const { useState, useEffect } = React;

const API = "/api/feedback";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    rating: 0,
    category: "",
    message: "",
  });
  const [feedbacks, setFeedbacks] = useState([]);
  const [toast, setToast] = useState({ show: false, type: "", msg: "" });
  const [submitting, setSubmitting] = useState(false);

  // Fetch existing feedbacks on mount
  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = () => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setFeedbacks(data.data);
      })
      .catch(() => {});
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const showToast = (type, msg) => {
    setToast({ show: true, type, msg });
    setTimeout(() => setToast({ show: false, type: "", msg: "" }), 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.rating || !form.category || !form.message) {
      showToast("error", "Please fill in all required fields");
      return;
    }

    setSubmitting(true);

    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          showToast("success", "Thank you for your feedback!");
          setForm({ name: "", email: "", phone: "", rating: 0, category: "", message: "" });
          fetchFeedbacks();
        } else {
          showToast("error", data.error || "Something went wrong");
        }
      })
      .catch(() => showToast("error", "Server error. Please try again."))
      .finally(() => setSubmitting(false));
  };

  return (
    <>
      {/* ---- Form Card ---- */}
      <div className="card">
        <div className="header">
          <h1>Customer Feedback</h1>
          <p>We'd love to hear your thoughts</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Name & Email */}
          <div className="row">
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Phone & Category */}
          <div className="row">
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option value="Product">Product</option>
                <option value="Service">Service</option>
                <option value="Support">Support</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Star Rating */}
          <div className="form-group">
            <label>Rating *</label>
            <div className="stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className={"star" + (form.rating >= n ? " active" : "")}
                  onClick={() => setForm({ ...form, rating: n })}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          {/* Message */}
          <div className="form-group">
            <label htmlFor="message">Your Feedback *</label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell us about your experience..."
              value={form.message}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Feedback"}
          </button>
        </form>
      </div>

      {/* ---- Feedback List ---- */}
      {feedbacks.length > 0 && (
        <div className="feedback-list">
          <h2>Recent Feedback</h2>
          {feedbacks.map((fb) => (
            <div key={fb._id} className="feedback-item">
              <div className="fi-top">
                <span className="fi-name">{fb.name}</span>
                <span className="fi-stars">
                  {"★".repeat(fb.rating) + "☆".repeat(5 - fb.rating)}
                </span>
              </div>
              <span className="fi-category">{fb.category}</span>
              <p className="fi-message">{fb.message}</p>
              <p className="fi-date">
                {new Date(fb.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* ---- Toast ---- */}
      <div className={"toast " + toast.type + (toast.show ? " show" : "")}>
        {toast.msg}
      </div>
    </>
  );
}

// Render the App
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
