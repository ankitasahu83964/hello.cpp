function generatePlan() {
  const age = document.getElementById("age").value;
  const weight = document.getElementById("weight").value;
  const height = document.getElementById("height").value;
  const goal = document.getElementById("goal").value;

  const output = document.getElementById("output");

  if (!age || !weight || !height) {
    output.innerText = "⚠️ Please fill all details!";
    return;
  }

  output.innerText = "⏳ Generating plan...";

  let workout = "";
  let diet = "";

  if (goal === "Muscle Gain") {
    workout = "🏋️ Pushups, Squats, Weight Training (4 days/week)";
    diet = "🥗 High protein diet: Eggs, Chicken, Milk, Paneer";
  } 
  else if (goal === "Fat Loss") {
    workout = "🏃 Cardio, Running, HIIT (5 days/week)";
    diet = "🥗 Low calorie diet: Fruits, Vegetables, Oats";
  } 
  else {
    workout = "🤸 Light exercise, Yoga (3 days/week)";
    diet = "🥗 Balanced diet with carbs, protein & fats";
  }

  setTimeout(() => {
    output.innerText = `
📅 7-Day Plan:

${workout}

🍽️ Diet Plan:
${diet}

💡 Tips:
- Drink 3L water daily
- Sleep 7-8 hours
- Stay consistent
    `;
  }, 1000);
}