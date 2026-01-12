document.addEventListener("DOMContentLoaded", () => {

Chart.defaults.devicePixelRatio = 2;
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.font.size = 14;
Chart.defaults.font.weight = "500";
Chart.defaults.plugins.legend.labels.boxWidth = 12;
Chart.defaults.plugins.legend.labels.padding = 16;



  fetch("https://6962dab32d146d9f58d2389b.mockapi.io/Orders")
    .then(response => {
      if (!response.ok) {
        throw new Error("Erro ao buscar dados da API");
      }
      return response.json();
    })
    .then(orders => {
      console.log("Dados recebidos:", orders);

      // KPIs
      document.getElementById("orders").innerText = orders.length;

      const totalRevenue = orders.reduce((total, order) => {
        return total + (Number(order.price) * Number(order.quantity));
      }, 0);

      document.getElementById("revenue").innerText =
        `R$ ${totalRevenue.toFixed(2)}`;

      // Produto mais vendido
      const productCount = {};

      orders.forEach(order => {
        const qty = Number(order.quantity);
        productCount[order.product] =
          (productCount[order.product] || 0) + qty;
      });

      let topProduct = "";
      let maxQuantity = 0;

      for (let product in productCount) {
        if (productCount[product] > maxQuantity) {
          maxQuantity = productCount[product];
          topProduct = product;
        }
      }

      document.getElementById("top-product").innerText = topProduct;

      // Tabela
      const tableBody = document.getElementById("orders-table");
      tableBody.innerHTML = "";

      orders.forEach(order => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${order.id}</td>
          <td>${order.product}</td>
          <td>R$ ${Number(order.price).toFixed(2)}</td>
          <td>${order.quantity}</td>
          <td>R$ ${(Number(order.price) * Number(order.quantity)).toFixed(2)}</td>
        `;
        tableBody.appendChild(row);
      });

      // ======================
      // 📊 GRÁFICOS (DENTRO DO FETCH)
      // ======================

      // Gráfico 1 — Faturamento por data
      const revenueByDate = {};

      orders.forEach(o => {
        const date = `Dia ${o.id}`;

        revenueByDate[date] =
          (revenueByDate[date] || 0) + (o.price * o.quantity);
      });

      new Chart(document.getElementById("revenueChart"), {
        type: "line",
        data: {
          labels: Object.keys(revenueByDate),
          datasets: [{
            label: "Faturamento",
            data: Object.values(revenueByDate),
            tension: 0.3
          }]
        }
      });

      // Gráfico 2 — Vendas por produto
      new Chart(document.getElementById("productsChart"), {
        type: "bar",
        data: {
          labels: Object.keys(productCount),
          datasets: [{
            label: "Quantidade vendida",
            data: Object.values(productCount)
          }]
        }
      });

      // Gráfico 3 — Categoria (GenAI)
      new Chart(document.getElementById("categoryChart"), {
        type: "pie",
        data: {
          labels: ["E-reader accessory"],
          datasets: [{
            data: [orders.length]
          }]
        }
      });

      // Gráfico 4 — Material
      new Chart(document.getElementById("materialChart"), {
        type: "bar",
        data: {
          labels: ["PU Leather"],
          datasets: [{
            label: "Quantidade",
            data: [orders.length]
          }]
        },
        options: {
          indexAxis: "y"
        }
      });

      // Gráfico 5 — Features
      new Chart(document.getElementById("featuresChart"), {
        type: "doughnut",
        data: {
          labels: ["Auto wake/sleep", "Magnetic closure", "Slim design"],
          datasets: [{
            data: [10, 8, 6]
          }]
        }
      });

    })
    .catch(error => {
      console.error("Erro no fetch:", error);
    });

  // 🌗 DARK MODE (FORA DO FETCH)
  const toggleButton = document.getElementById("theme-toggle");
  const root = document.documentElement;

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    root.setAttribute("data-theme", "light");
    toggleButton.textContent = "🌞 Light";
  }

  toggleButton.addEventListener("click", () => {
    const isLight = root.getAttribute("data-theme") === "light";

    if (isLight) {
      root.removeAttribute("data-theme");
      localStorage.setItem("theme", "dark");
      toggleButton.textContent = "🌙 Dark";
    } else {
      root.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
      toggleButton.textContent = "🌞 Light";
    }
  });

});
