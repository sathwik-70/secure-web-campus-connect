import { useEffect, useState } from "react";
import { apiRequest, getStoredUser } from "../api";

export default function Events() {
  const user = getStoredUser();
  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    async function loadEvents() {
      setLoading(true);
      try {
        const { ok, data } = await apiRequest("/event");
        if (ignore) return;
        if (ok) {
          setEvents(data.data || []);
        } else {
          setError(data.message || "Could not load events.");
        }
      } catch {
        if (!ignore) setError("Could not fetch events.");
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    loadEvents();
    return () => {
      ignore = true;
    };
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    setError("");
    try {
      const { ok, data } = await apiRequest(
        "/event/create",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, description, date, venue }),
        },
        { auth: true }
      );
      if (!ok) {
        setError(data.message || "Failed to create event.");
        return;
      }
      setEvents((prev) => [...prev, data.data]);
      setTitle("");
      setDescription("");
      setDate("");
      setVenue("");
    } catch {
      setError("Error creating event.");
    }
  }

  async function handleDelete(id) {
    setError("");
    try {
      const { ok, data } = await apiRequest(
        `/event/${id}`,
        { method: "DELETE" },
        { auth: true }
      );
      if (!ok) {
        setError(data.message || "Could not delete event.");
        return;
      }
      setEvents((prev) => prev.filter((ev) => ev._id !== id));
    } catch {
      setError("Error deleting event.");
    }
  }

  const currentUserId = user?.id || user?._id;

  return (
    <main className="page-container">
      <h2>Campus Events</h2>

      <form className="box create-box" onSubmit={handleCreate}>
        <h3>Add Event</h3>
        {error && <p className="error-msg">{error}</p>}

        <label htmlFor="ev-title">Title :</label>
        <input
          id="ev-title"
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label htmlFor="ev-date">Date :</label>
        <input
          id="ev-date"
          type="date"
          required
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label htmlFor="ev-venue">Venue :</label>
        <input
          id="ev-venue"
          type="text"
          value={venue}
          onChange={(e) => setVenue(e.target.value)}
        />

        <label htmlFor="ev-desc">Description :</label>
        <textarea
          id="ev-desc"
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Create Event</button>
      </form>

      {loading ? (
        <p>Loading events...</p>
      ) : events.length === 0 ? (
        <p>No campus events scheduled yet.</p>
      ) : (
        <div className="cardorder">
          {events.map((ev) => {
            const creatorId = ev.createdby?._id;
            const canDelete =
              user?.role === "admin" || (creatorId && creatorId === currentUserId);
            return (
              <div key={ev._id} className="card">
                <h3>{ev.title}</h3>
                <p>
                  <strong>Date:</strong> {new Date(ev.date).toLocaleDateString()} |{" "}
                  <strong>Venue:</strong> {ev.venue || "TBA"}
                </p>
                <p>{ev.description}</p>
                <small>Created by {ev.createdby?.name || "Member"}</small>
                {canDelete && (
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => handleDelete(ev._id)}
                  >
                    Delete Event
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
