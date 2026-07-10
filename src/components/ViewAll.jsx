import React, { useEffect, useState } from "react";

function ViewAll() {
  const [missions, setMissions] = useState([]);

  useEffect(() => {
    fetch(
      "https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/mission.json"
    )
      .then((response) => response.json())
      .then((data) => setMissions(data))
      .catch((error) => console.log(error));
  }, []);

  const getBadge = (status) => {
    switch (status.toLowerCase()) {
      case "active":
        return "success";
      case "upcoming":
        return "primary";
      case "completed":
        return "secondary";
      default:
        return "dark";
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">All Missions</h2>

      <div className="row g-4">
        {missions.map((mission, index) => (
          <div
            className="col-12 col-sm-6 col-md-6 col-lg-4 col-xl-3"
            key={index}
          >
            <div className="card h-100 shadow-sm">
              <img
                src={mission.image}
                className="card-img-top"
                alt={mission.name}
                style={{ height: "220px", objectFit: "cover" }}
              />

              <div className="card-body">
                <h5 className="card-title">{mission.name}</h5>

                <p className="card-text mb-1">
                  <strong>Agency:</strong> {mission.agency}
                </p>

                <p className="card-text mb-1">
                  <strong>Destination:</strong> {mission.destination}
                </p>

                <p className="card-text mb-1">
                  <strong>Launch Year:</strong> {mission.launch_year}
                </p>

                <p className="card-text mb-1">
                  <strong>Budget:</strong> {mission.budget}
                </p>

                <p className="card-text">
                  <strong>Status:</strong>{" "}
                  <span className={`badge bg-${getBadge(mission.status)}`}>
                    {mission.status}
                  </span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ViewAll;