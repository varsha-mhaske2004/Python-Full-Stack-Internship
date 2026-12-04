
function RecentActivities() {
  const activities = [
    {
      id: 1,
      title: "New Destination Added",
      description: "A new travel destination was added.",
      date: "Today",
      icon: "🌍"
    },
    {
      id: 2,
      title: "Travel Package Updated",
      description: "Travel package details were updated.",
      date: "Today",
      icon: "✈️"
    },
    {
      id: 3,
      title: "New User Registered",
      description: "A new user registered successfully.",
      date: "Today",
      icon: "👤"
    },
    {
      id: 4,
      title: "New Offer Created",
      description: "A new promotional offer was created.",
      date: "Yesterday",
      icon: "🎉"
    }
  ];

  return (
    <div className="recent-activities">
      <h3>Recent Activities</h3>

      <div className="activity-list">
        {activities.map((activity) => (
          <div className="activity-item" key={activity.id}>
            <div className="activity-icon">
              {activity.icon}
            </div>

            <div className="activity-details">
              <h4>{activity.title}</h4>
              <p>{activity.description}</p>
            </div>

            <span className="activity-date">
              {activity.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentActivities;
