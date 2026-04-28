import React, { useState } from "react";
import FeedbackForm from "./FeedbackForm";
import FeedbackList from "./FeedbackList";

function App() {
  const [refresh, setRefresh] = useState(0);

  const handleNewFeedback = () => {
    setRefresh((prev) => prev + 1);
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold">Student Feedback System</h1>
        <p className="text-muted">Submit and view feedback for your subjects</p>
      </div>
      <div className="row">
        <div className="col-md-5">
          <FeedbackForm onSubmitSuccess={handleNewFeedback} />
        </div>
        <div className="col-md-7">
          <FeedbackList refresh={refresh} />
        </div>
      </div>
    </div>
  );
}

export default App;
