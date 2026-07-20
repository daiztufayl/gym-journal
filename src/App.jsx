import "./App.css";

function App() {
  return (
    <main className="app">
      <header className="header">
        <div>
          <p className="label">MY FITNESS JOURNEY</p>
          <h1>Gym Journal</h1>
          <p>Daily meals, calories and progress.</p>
        </div>

        <button className="login-button">Owner Login</button>
      </header>

      <section className="summary">
        <div>
          <span>Calories</span>
          <strong>1,850 kcal</strong>
        </div>

        <div>
          <span>Protein</span>
          <strong>135 g</strong>
        </div>

        <div>
          <span>Body weight</span>
          <strong>89 kg</strong>
        </div>
      </section>

      <section>
        <div className="section-heading">
          <div>
            <p className="label">21 JULY 2026</p>
            <h2>Day 1</h2>
          </div>

          <button className="add-button">+ Add meal</button>
        </div>

        <article className="meal-card">
          <div className="meal-image">No photo</div>

          <div className="meal-content">
            <span className="meal-type">LUNCH</span>
            <h3>Grilled chicken with rice</h3>
            <p>Grilled chicken breast, white rice and vegetables.</p>

            <div className="nutrition">
              <span>720 kcal</span>
              <span>55 g protein</span>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}

export default App;