import React, { useState, useEffect } from "react";
import axios from "axios";

function FeedbackList({ refresh }) {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterSubject, setFilterSubject] = useState("");
  const [avgRating, setAvgRating] = useState(null);
  const [filterCount, setFilterCount] = useState(null);

  const fetchFeedbacks = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get("http://localhost:5000/api/feedbacks");
      setFeedbacks(res.data);
      setAvgRating(null);
      setFilterCount(null);
    } catch (err) {
      setError("Failed to load feedback.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, [refresh]);

  const handleFilter = async (e) => {
    e.preventDefault();
    if (!filterSubject.trim()) { fetchFeedbacks(); return; }
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`http://localhost:5000/api/feedbacks/${filterSubject}`);
      setFeedbacks(res.data.feedbacks);
      setAvgRating(res.data.averageRating);
      setFilterCount(res.data.count);
    } catch (err) {
      if (err.response?.status === 404) {
        setFeedbacks([]);
        setAvgRating(null);
        setFilterCount(0);
        setError(`No feedback found for subject: "${filterSubject}"`);
      } else {
        setError("Error fetching filtered feedback.");
      }
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => "★".repeat(rating) + "☆".repeat(5 - rating);

  return (
    <div className="card shadow-sm p-4">
      <h4 className="mb-3">All Feedback</h4>
      <form onSubmit={handleFilter} className="d-flex gap-2 mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Filter by subject..."
          value={filterSubject}
          onChange={(e) => setFilterSubject(e.target.value)}
        />
        <button type="submit" className="btn btn-outline-secondary">Filter</button>
        <button type="button" className="btn btn-outline-danger"
          onClick={() => { setFilterSubject(""); fetchFeedbacks(); }}>
          Clear
        </button>
      </form>
      {avgRating && (
        <div className="alert alert-info mb-3">
          <strong>Average Rating for "{filterSubject}":</strong> {avgRating} / 5 ({filterCount} response{filterCount !== 1 ? "s" : ""})
        </div>
      )}
      {loading && <p className="text-muted">Loading...</p>}
      {error && <div className="alert alert-warning">{error}</div>}
      {!loading && feedbacks.length === 0 && !error && (
        <p className="text-muted">No feedback submitted yet.</p>
      )}
      {!loading && feedbacks.length > 0 && (
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Student Name</th>
                <th>Subject</th>
                <th>Rating</th>
                <th>Comments</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.map((fb, index) => (
                <tr key={fb._id}>
                  <td>{index + 1}</td>
                  <td>{fb.studentName}</td>
                  <td><span className="badge bg-primary">{fb.subject}</span></td>
                  <td>{renderStars(fb.rating)} ({fb.rating}/5)</td>
                  <td>{fb.comments || <em className="text-muted">No comment</em>}</td>
                  <td>{new Date(fb.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default FeedbackList;
