
import FeedbackForm from "./components/FeedbackForm";
import Slideshow from "./components/Slideshow";
import TodoApp from "./components/Todoapp";

function App() {
  return (
    <div className="p-6 space-y-6">
      <FeedbackForm />
      <Slideshow />
      <TodoApp />
    </div>
  );
}

export default App;
