
import genToken from "../config/token.js";
import User from "../models/user.model.js";
import { firebaseAuth } from "../config/firebaseAdmin.js";

// Google + Email/Password Authentication
export const googleAuth = async (req, res) => {
  try {
    const { idToken, name: requestedName } = req.body;

    // Validate Firebase ID token
    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: "Firebase ID token is required"
      });
    }

    // Verify Firebase identity
    const decodedToken =
      await firebaseAuth.verifyIdToken(idToken);

    // Require verified email
    if (!decodedToken.email || !decodedToken.email_verified) {
      return res.status(401).json({
        success: false,
        message: "Verified email is required"
      });
    }

    const firebaseUid = decodedToken.uid;
    const email = decodedToken.email.toLowerCase();

    // Get user's name
    const name =
      decodedToken.name ||
      requestedName?.trim() ||
      email.split("@")[0];

    // Find existing account
    let user = await User.findOne({
      $or: [
        { firebaseUid },
        { email }
      ]
    });

    // Create new user if account doesn't exist
    if (!user) {
      user = await User.create({
        name,
        email,
        firebaseUid
      });

    } else {
      // Prevent linking another Firebase identity
      if (
        user.firebaseUid &&
        user.firebaseUid !== firebaseUid
      ) {
        return res.status(409).json({
          success: false,
          message: "This email is linked to another account"
        });
      }

      // Link Firebase UID to existing account
      user.firebaseUid = firebaseUid;

      // Update name if missing
      if (!user.name) {
        user.name = name;
      }

      await user.save();
    }

    // Generate application JWT
    const token = await genToken(user._id);

    const isProduction =
      process.env.NODE_ENV === "production";

    // Set secure authentication cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.status(200).json({
      success: true,
      message: "Authentication successful",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        credits: user.credits,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Authentication Error:", error);

    return res.status(401).json({
      success: false,
      message: "Authentication failed"
    });
  }
};


// Logout
export const logOut = async (req, res) => {
  try {
    const isProduction =
      process.env.NODE_ENV === "production";

    res.clearCookie("token", {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax"
    });

    return res.status(200).json({
      success: true,
      message: "Logout successful"
    });

  } catch (error) {
    console.error("Logout Error:", error);

    return res.status(500).json({
      success: false,
      message: "Logout failed"
    });
  }
};
