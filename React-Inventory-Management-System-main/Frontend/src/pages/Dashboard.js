import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CubeIcon,
  MapPinIcon,
  ShoppingBagIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";
import AuthContext from "../AuthContext";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import {
  sampleLocations,
  sampleProducts,
  sampleSales,
} from "../data/beautyBlossomData";

ChartJS.register(ArcElement, Tooltip, Legend);
export const data = {
  labels: ["Apple", "Knorr", "Shoop", "Green", "Purple", "Orange"],
  datasets: [
    {
      label: "# of Votes",
      data: [0, 1, 5, 8, 9, 15],
      backgroundColor: [
        "rgba(255, 99, 132, 0.2)",
        "rgba(54, 162, 235, 0.2)",
        "rgba(255, 206, 86, 0.2)",
        "rgba(75, 192, 192, 0.2)",
        "rgba(153, 102, 255, 0.2)",
        "rgba(255, 159, 64, 0.2)",
      ],
      borderColor: [
        "rgba(255, 99, 132, 1)",
        "rgba(54, 162, 235, 1)",
        "rgba(255, 206, 86, 1)",
        "rgba(75, 192, 192, 1)",
        "rgba(153, 102, 255, 1)",
        "rgba(255, 159, 64, 1)",
      ],
      borderWidth: 1,
    },
  ],
};

const cards = [
  {
    label: "Total products",
    value: sampleProducts.length,
    icon: CubeIcon,
    color: "bg-blossom-100 text-blossom-700",
  },
  {
    label: "Stock quantity",
    value: sampleProducts.reduce(
      (sum, product) => sum + product.quantity,
      0
    ),
    icon: ShoppingBagIcon,
    color: "bg-sage-100 text-sage-700",
  },
  {
    label: "Stock locations",
    value: sampleLocations.length,
    icon: MapPinIcon,
    color: "bg-amber-100 text-amber-700",
  },
  {
    label: "Recent sales",
    value: sampleSales.length,
    icon: ShoppingBagIcon,
    color: "bg-violet-100 text-violet-700",
  },
];

function Dashboard() {
  const [saleAmount, setSaleAmount] = useState("");
  const [purchaseAmount, setPurchaseAmount] = useState("");
  const [stores, setStores] = useState([]);
  const [products, setProducts] = useState([]);

  const [chart, setChart] = useState({
    options: {
      chart: {
        id: "basic-bar",
      },
      xaxis: {
        categories: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
      },
    },
    series: [
      {
        name: "series",
        data: [10, 20, 40, 50, 60, 20, 10, 35, 45, 70, 25, 70],
      },
    ],
  });

  // Update Chart Data
  const updateChartData = (salesData) => {
    setChart({
      ...chart,
      series: [
        {
          name: "Monthly Sales Amount",
          data: [...salesData],
        },
      ],
    });
  };

  const authContext = useContext(AuthContext);

  useEffect(() => {
    fetchTotalSaleAmount();
    fetchTotalPurchaseAmount();
    fetchStoresData();
    fetchProductsData();
    fetchMonthlySalesData();
  }, []);

  // Fetching total sales amount
  const fetchTotalSaleAmount = () => {
    fetch(
      `http://localhost:4000/api/sales/get/${authContext.user}/totalsaleamount`
    )
      .then((response) => response.json())
      .then((datas) => setSaleAmount(datas.totalSaleAmount));
  };

  // Fetching total purchase amount
  const fetchTotalPurchaseAmount = () => {
    fetch(
      `http://localhost:4000/api/purchase/get/${authContext.user}/totalpurchaseamount`
    )
      .then((response) => response.json())
      .then((datas) => setPurchaseAmount(datas.totalPurchaseAmount));
  };

  // Fetching all stores data
  const fetchStoresData = () => {
    fetch(`http://localhost:4000/api/store/get/${authContext.user}`)
      .then((response) => response.json())
      .then((datas) => setStores(datas));
  };

  // Fetching Data of All Products
  const fetchProductsData = () => {
    fetch(`http://localhost:4000/api/product/get/${authContext.user}`)
      .then((response) => response.json())
      .then((datas) => setProducts(datas))
      .catch((err) => console.log(err));
  };

  // Fetching Monthly Sales
  const fetchMonthlySalesData = () => {
    fetch(`http://localhost:4000/api/sales/getmonthly`)
      .then((response) => response.json())
      .then((datas) => updateChartData(datas.salesAmount))
      .catch((err) => console.log(err));
  };

  const lowStock = sampleProducts.filter((product) => product.quantity < 12);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-sage-700">
            Thursday, 21 December
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-stone-900">
            Good morning, Beauty Blossom
          </h1>
        </div>
        <span className="w-fit rounded-full border border-blossom-200 bg-blossom-50 px-3 py-1.5 text-xs font-medium text-blossom-700">
          Sample prototype data
        </span>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <article
              key={card.label}
              className="rounded-2xl border border-stone-200 bg-white p-5 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-stone-500">{card.label}</p>
                  <p className="mt-2 text-3xl font-semibold text-stone-900">
                    {card.value}
                  </p>
                </div>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.color}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(320px,.55fr)]">
        <article className="rounded-2xl border border-stone-200 bg-white shadow-soft">
          <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
            <div>
              <h2 className="font-semibold text-stone-900">Recent sales</h2>
              <p className="mt-1 text-xs text-stone-500">
                Latest customer orders
              </p>
            </div>
            <Link
              to="/sales"
              className="text-sm font-medium text-blossom-700 hover:text-blossom-800"
            >
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-50 text-xs uppercase text-stone-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-5 py-3 font-medium">Product</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 text-right font-medium">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {sampleSales.slice(0, 4).map((sale) => (
                  <tr key={sale.id}>
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-stone-900">
                      {sale.customer}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-stone-600">
                      {sale.product}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-stone-500">
                      {sale.date}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right font-semibold text-stone-900">
                      ${sale.total}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="rounded-2xl border border-stone-200 bg-white p-5 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <ExclamationTriangleIcon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-semibold text-stone-900">Low-stock alerts</h2>
              <p className="text-xs text-stone-500">Below 12 units</p>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {lowStock.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between rounded-xl bg-stone-50 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-stone-900">
                    {product.name}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-500">
                    {product.sku}
                  </p>
                </div>
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-700">
                  {product.quantity} left
                </span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}

export default Dashboard;
