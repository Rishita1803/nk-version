document.addEventListener("DOMContentLoaded", function () {

    const ctx = document.getElementById('attackChart');

    if (!ctx) return; // Prevent error if chart not on page

    let attackData = {
        labels: ['Phishing', 'Malware', 'Identity Theft', 'SMS Scam'],
        datasets: [{
            label: 'Attacks in Last Hour',
            data: [10, 15, 5, 8],
            backgroundColor: [
                '#00ADB5',
                '#393E46',
                '#00cfd6',
                '#008b91'
            ]
        }]
    };

    const attackChart = new Chart(ctx, {
        type: 'bar',
        data: attackData,
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });

    // Simulated real-time update
    setInterval(() => {
        attackChart.data.datasets[0].data =
            attackChart.data.datasets[0].data.map(
                value => value + Math.floor(Math.random() * 5)
            );
        attackChart.update();
    }, 5000);

});
