  <script>
    function calculateBMI() {
      let weight = parseFloat(document.getElementById("weight").value);
      let height = parseFloat(document.getElementById("height").value);
      let bmi = weight / (height * height);
      document.getElementById("result").innerText = "Your BMI is " + bmi.toFixed(2);
    }
  </script>