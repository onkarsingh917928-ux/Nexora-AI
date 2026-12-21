
import genToken from "../config/token.js";
import User from "../models/user.model.js";
import { firebaseAuth } from "../config/firebaseAdmin.js";

// Cookie configuration
const getCookieOptions = () => {
  const isProduction = process.env.NODE_ENV === "production";

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000
  };
};

// Google Authentication
export const googleAuth = async (req, res) => {
  try {
    const { idToken, name: requestedName } = req.body;

    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: "Firebase ID token is required"
      });
    }

    const decodedToken = await firebaseAuth.verifyIdToken(idToken);

    if (!decodedToken.email || !decodedToken.email_verified) {
      return res.status(401).json({
        success: false,
        message: "Verified email is required"
      });
    }

    const firebaseUid = decodedToken.uid;
    const email = decodedToken.email.toLowerCase();

    const name =
      decodedToken.name ||
      requestedName?.trim() ||
      email.split("@")[0];

    let user = await User.findOne({
      $or: [{ firebaseUid }, { email }]
    });

    if (!user) {
      user = await User.create({
        name,
        email,
        firebaseUid
      });
    } else {
      if (
        user.firebaseUid &&
        user.firebaseUid !== firebaseUid
      ) {
        return res.status(409).json({
          success: false,
          message: "This email is linked to another account"
        });
      }

      user.firebaseUid = firebaseUid;

      if (!user.name) {
        user.name = name;
      }

      await user.save();
    }

    const token = await genToken(user._id);

    res.cookie("token", token, getCookieOptions());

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
    const { maxAge, ...clearOptions } = getCookieOptions();

    res.clearCookie("token", clearOptions);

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
