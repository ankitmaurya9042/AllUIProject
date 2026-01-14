import { AfterViewInit, Component, ViewChild } from '@angular/core';
import Chart from 'chart.js/auto'
import { HttpServiceService } from '../http-service.service';
import { resultData } from '../result-data';

@Component({
  selector: 'app-region',
  templateUrl: './region.component.html',
  styleUrls: ['./region.component.css']
})
export class RegionComponent implements AfterViewInit {

  // Declare canvas and context variables
  canvas: any;
  ctx: any;

  // ViewChild decorator to get a reference to the canvas element
  @ViewChild('pieCanvas') pieCanvas!: { nativeElement: any };

  // Declare pieChart variable
  pieChart: any;

  // Inject HttpServiceService into the component constructor
  constructor(private http: HttpServiceService) { }

  // Declare an array to store resultData objects
  private data: resultData[] = [];

  // After the view has initialized, fetch data and render the chart
  ngAfterViewInit(): void {
    this.pieChartBrowser();

    // Subscribe to the HTTP service for fetching data
    this.http.proccessGetRequest("countByRegion").subscribe((result) => {
      console.log(result);
      const keys = Object.keys(result);

      // Iterate through the keys and populate the data array
      for (let i = 0; i < keys.length; i++) {
        let key = keys[i];
        if (key) {
          this.data.push({ "key": key, "value": result[key] });
        }
      }

      // Extract labels and chart data
      const labels = this.data.map(item => item.key);
      const chartData = keys.map(key => result[key]);

      // Update chart data and labels
      this.pieChart.data.labels = labels;
      this.pieChart.data.datasets[0].data = chartData;

      // Update the chart
      this.pieChart.update();
    });
  }

  // Create and customize the pie chart
  pieChartBrowser(): void {
    this.canvas = this.pieCanvas.nativeElement;
    this.ctx = this.canvas.getContext('2d');

    // Set canvas dimensions
    this.ctx.canvas.width = 1400;
    this.ctx.canvas.height = 590;

    // Initialize the pie chart
    this.pieChart = new Chart(this.ctx, {
      type: 'bar',
      data: {
        labels: [], // Placeholder for labels
        datasets: [
          {
            label: "Region count",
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
            data: [], // Placeholder for chart data
          },
        ],
      },
      options: {
        responsive: false,
        plugins: {
          title: {
            display: true,
            text: ' Region bar chart',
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
