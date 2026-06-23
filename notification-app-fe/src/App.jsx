import "./App.css";
import NotificationCard from "./components/NotificationCard";

export default function App() {
  const notification = {
    title: "Assessment Update",
    message: "Your submission was successful.",
    category: "System"
  };

  return (
    <div>
      <h1>Notifications App</h1>
      <NotificationCard notification={notification} />
    </div>
  );
}