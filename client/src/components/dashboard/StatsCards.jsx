
import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import {
  BsCoin,
  BsMic,
  BsClockHistory,
  BsGraphUp
} from "react-icons/bs";

const formatPracticeTime = (seconds) => {
  const totalMinutes = Math.round(seconds / 60);

  if (totalMinutes < 1) {
    return seconds > 0 ? "<1m" : "0m";
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }

  return `${minutes}m`;
};

const StatsCards = ({ interviews = [] }) => {
  const userData = useSelector((state) => state.user.userData);

  const stats = useMemo(() => {
    const completed = interviews.length;

    const totalScore = interviews.reduce(
      (sum, item) => sum + Number(item.totalScore || 0),
      0
    );

    const averageScore = completed
      ? (totalScore / completed).toFixed(1)
      : "0.0";

    // Duration is stored in seconds.
    const totalPracticeSeconds = interviews.reduce(
      (sum, item) => sum + Math.max(0, Number(item.duration) || 0),
      0
    );

    const practiceTime = formatPracticeTime(totalPracticeSeconds);

    return [
      {
        title: "Available Credits",
        value: userData?.credits ?? "--",
        description: "Your current balance",
        icon: BsCoin,
        color: "bg-green-50 text-green-600"
      },
      {
        title: "Interviews Completed",
        value: completed,
        description: "Total completed interviews",
        icon: BsMic,
        color: "bg-blue-50 text-blue-600"
      },
      {
        title: "Practice Time",
        value: practiceTime,
        description: "Total interview practice time",
        icon: BsClockHistory,
        color: "bg-purple-50 text-purple-600"
      },
      {
        title: "Average Score",
        value: averageScore,
        description: "Average score out of 10",
        icon: BsGraphUp,
        color: "bg-orange-50 text-orange-600"
      }
    ];
  }, [interviews, userData?.credits]);

  return (
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-gray-500 font-medium">
                {stat.title}
              </p>

              <div className={`p-3 rounded-xl ${stat.color}`}>
                <Icon size={21} />
              </div>
            </div>

            <h3 className="text-3xl font-extrabold text-gray-900">
              {stat.value}
            </h3>

            <p className="text-xs text-gray-400 mt-2">
              {stat.description}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;
