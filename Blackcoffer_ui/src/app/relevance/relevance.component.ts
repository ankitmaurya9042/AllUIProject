import { AfterViewInit, Component, ViewChild } from '@angular/core';
import Chart from 'chart.js/auto';
import { HttpServiceService } from '../http-service.service';
import { resultData } from '../result-data';

@Component({
  selector: 'app-relevance',
  templateUrl: './relevance.component.html',
  styleUrls: ['./relevance.component.css']
})
export class RelevanceComponent implements AfterViewInit {

  // Declare variables for canvas and context
  canvas: any;
  ctx: any;

  // Reference to the canvas element using ViewChild
  @ViewChild('pieCanvas') pieCanvas!: { nativeElement: any };

  // Declare a variable to hold the pieChart instance
  pieChart: any;

  constructor(private http: HttpServiceService) { }

  // Array to hold result data
  private data: resultData[] = [];

  ngAfterViewInit(): void {
    // Call the function to set up the pie chart
    this.pieChartBrowser();

    // Make an HTTP request to get data from the service
    this.http.proccessGetRequest("countByRelevance").subscribe((result) => {
      console.log(result);
      const keys = Object.keys(result);
      for (let i = 0; i < keys.length; i++) {
        let key = keys[i];
        if (key) {
          this.data.push({ "key": key, "value": result[key] });
        }
      }
      const labels = this.data.map(item => item.key);
      const chartData = keys.map(key => result[key]);

      // Update the chart's data and labels
      this.pieChart.data.labels = labels;
      this.pieChart.data.datasets[0].data = chartData;

      // Update the chart
      this.pieChart.update();
    });

  }

  pieChartBrowser(): void {
    // Get the canvas and context from the ViewChild reference
    this.canvas = this.pieCanvas.nativeElement;
    this.ctx = this.canvas.getContext('2d');

    // Set canvas dimensions
    this.ctx.canvas.width = 590;
    this.ctx.canvas.height = 100;

    // Create a new Chart instance for the radar chart
    this.pieChart = new Chart(this.ctx, {
      type: 'radar',
      data: {
        labels: [], // Labels for the chart
        datasets: [
          {
            label: "Relevance count",
            backgroundColor: [
              '#2ecc71',
              '#3498db',
              '#95a5a6',
              '#9b59b6',
              '#f1c40f',
              '#e74c3c',
            ],
            borderColor: ['red', 'blue', 'fuchsia', 'green', 'navy', 'black'],
            borderWidth: 2,
            data: [], // Actual data points
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: 'Relevance radar chart',
            color: 'navy',
            position: 'bottom',
            align: 'center',
            font: {
              weight: 'bold'
            },
            padding: 8,
            fullSize: true,
          }
        }
      },
    });
  }
}
