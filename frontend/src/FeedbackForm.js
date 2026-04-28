import React, { useState } from "react";
import axios from "axios";

function FeedbackForm({ onSubmitSuccess }) {
  const [formData, setFormData] = useState({
    studentName: "",
    subject: "",
    rating: "",
    comments: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.studentName.trim()) newErrors.studentName = "Student name is required";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.rating) {
      newErrors.rating = "Rating is required";
    } else if (formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = "Rating must be between 1 and 5";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      await axios.post("http://localhost:5000/api/feedback", {
        ...formData,
        rating: Number(formData.rating),
      });
      setMessage({ type: "success", text: "Feedback submitted successfully!" });
      setFormData({ studentName: "", subject: "", rating: "", comments: "" });
      if (onSubmitSuccess) onSubmitSuccess();
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.error || "Something went wrong. Try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow-sm p-4 mb-4">
      <h4 className="mb-3">Submit Feedback</h4>
      {message && (
        <div className={`alert ${message.type === "success" ? "alert-success" : "alert-danger"}`}>
          {message.text}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Student Name</label>
          <input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            className={`form-control ${errors.studentName ? "is-invalid" : ""}`}
            placeholder="Enter your name"
          />
          {errors.studentName && <div className="invalid-feedback">{errors.studentName}</div>}
        </div>
        <div className="mb-3">
          <label className="form-label">Subject</label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className={`form-control ${errors.subject ? "is-invalid" : ""}`}
            placeholder="e.g. Mathematics, Physics"
          />
          {errors.subject && <div className="invalid-feedback">{errors.subject}</div>}
        </div>
        <div className="mb-3">
          <label className="form-label">Rating (1-5)</label>
          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            className={`form-control ${errors.rating ? "is-invalid" : ""}`}
            placeholder="Enter rating between 1 and 5"
            min="1"
            max="5"
          />
          {errors.rating && <div className="invalid-feedback">{errors.rating}</div>}
        </div>
        <div className="mb-3">
          <label className="form-label">Comments (optional)</label>
          <textarea
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            className="form-control"
            rows="3"
            placeholder="Any additional feedback..."
          />
        </div>
        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>
    </div>
  );
}

export default FeedbackForm;
