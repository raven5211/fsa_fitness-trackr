import { useEffect, useState } from "react";
import { removeActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function ActivityList({ activities, syncActivities }) {
  const { token } = useAuth();

  const [selectedActivity, setSelectedActivty] = useState({});
  const [error, setError] = useState(null);

  const tryRemoveActivity = async (activity) => {
    setError(null);
    setSelectedActivty(activity);

    try {
      await removeActivity(token, activity);
      syncActivities();
      setSelectedActivty(null);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <ul>
      {activities.map((activity) => (
        <li key={activity.id} className="activity">
          <button
            onClick={() => {
              return tryRemoveActivity(activity);
            }}
          >
            Delete
          </button>

          {activity.name}

          {selectedActivity.id === activity.id && <p role="alert">{error}</p>}
        </li>
      ))}
    </ul>
  );
}
