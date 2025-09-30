import './App.css';
import Button from './Components/Button/Button';

function App() {
  return (
    <main className="app">
      <h1>Orange Design System – Button Preview</h1>

      <section className="button-group">
        <h2>Primary</h2>
        <div className="button-row">
          <Button label="Default" variant="primary" state="default" />
          <Button label="Hover" variant="primary" state="hover" />
          <Button label="Selected" variant="primary" state="selected" />
        </div>
      </section>

      <section className="button-group">
        <h2>Secondary</h2>
        <div className="button-row">
          <Button label="Default" variant="secondary" state="default" />
          <Button label="Hover" variant="secondary" state="hover" />
          <Button label="Selected" variant="secondary" state="selected" />
        </div>
      </section>
    </main>
  );
}

export default App;
