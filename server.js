require("dotenv").config();

const express = require("express");
const multer = require("multer");
const path = require("path");
const sanityClient = require("./sanityClient");
const {
  homepageQuery,
  aboutQuery,
  materialsQuery,
  processQuery,
  workQuery,
  serviceAreaQuery,
  careSheetsQuery,
  serviceRequestQuery,
} = require("./sanityQueries");
const { renderHomepage } = require("./render/homepage");
const { renderAbout } = require("./render/about");
const { renderMaterials } = require("./render/materials");
const { renderProcess } = require("./render/process");
const { renderWork } = require("./render/work");
const { renderServiceArea } = require("./render/serviceArea");
const { renderCareSheets } = require("./render/careSheets");
const { renderServiceRequest } = require("./render/serviceRequest");

const app = express();
const upload = multer();

console.log("SERVER STARTED");
console.log("TOKEN EXISTS:", !!process.env.MONDAY_API_TOKEN);

app.get("/", async (req, res) => {
  try {
    const data = await sanityClient.fetch(homepageQuery);
    res.send(renderHomepage(data));
  } catch (error) {
    console.error("Homepage render failed:", error);
    res.sendFile(__dirname + "/index.html");
  }
});

app.get("/index.html", async (req, res) => {
  try {
    const data = await sanityClient.fetch(homepageQuery);
    res.send(renderHomepage(data));
  } catch (error) {
    console.error("Homepage render failed:", error);
    res.sendFile(__dirname + "/index.html");
  }
});

app.get("/about.html", async (req, res) => {
  try {
    const data = await sanityClient.fetch(aboutQuery);
    res.send(renderAbout(data));
  } catch (error) {
    console.error("About render failed:", error);
    res.sendFile(__dirname + "/about.html");
  }
});

app.get("/materials.html", async (req, res) => {
  try {
    const data = await sanityClient.fetch(materialsQuery);
    res.send(renderMaterials(data));
  } catch (error) {
    console.error("Materials render failed:", error);
    res.sendFile(__dirname + "/materials.html");
  }
});

app.get("/process.html", async (req, res) => {
  try {
    const data = await sanityClient.fetch(processQuery);
    res.send(renderProcess(data));
  } catch (error) {
    console.error("Process render failed:", error);
    res.sendFile(__dirname + "/process.html");
  }
});

app.get("/work.html", async (req, res) => {
  try {
    const data = await sanityClient.fetch(workQuery);
    res.send(renderWork(data));
  } catch (error) {
    console.error("Work render failed:", error);
    res.sendFile(__dirname + "/work.html");
  }
});

app.get("/service-area.html", async (req, res) => {
  try {
    const data = await sanityClient.fetch(serviceAreaQuery);
    res.send(renderServiceArea(data));
  } catch (error) {
    console.error("Service Area render failed:", error);
    res.sendFile(__dirname + "/service-area.html");
  }
});

app.get("/care-sheets.html", async (req, res) => {
  try {
    const data = await sanityClient.fetch(careSheetsQuery);
    res.send(renderCareSheets(data));
  } catch (error) {
    console.error("Care Sheets render failed:", error);
    res.sendFile(__dirname + "/care-sheets.html");
  }
});

app.get("/service-request.html", async (req, res) => {
  try {
    const data = await sanityClient.fetch(serviceRequestQuery);
    res.send(renderServiceRequest(data));
  } catch (error) {
    console.error("Service Request render failed:", error);
    res.sendFile(__dirname + "/service-request.html");
  }
});

app.use(express.static(path.join(__dirname)));

const MONDAY_API_URL = "https://api.monday.com/v2";

async function mondayRequest(query, variables) {
  const response = await fetch(MONDAY_API_URL, {
    method: "POST",
    headers: {
      Authorization: process.env.MONDAY_API_TOKEN,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
  });

  const data = await response.json();

  if (!response.ok || data.errors) {
    console.error("Monday API error:", JSON.stringify(data, null, 2));
    throw new Error("Monday API request failed");
  }

  return data;
}

async function createMondayItem({ boardId, groupId, itemName, columnValues }) {
  const query = `
    mutation CreateItem($boardId: ID!, $groupId: String!, $itemName: String!, $columnValues: JSON!) {
      create_item(
        board_id: $boardId,
        group_id: $groupId,
        item_name: $itemName,
        column_values: $columnValues
      ) {
        id
      }
    }
  `;

  return mondayRequest(query, {
    boardId,
    groupId,
    itemName,
    columnValues: JSON.stringify(columnValues),
  });
}

function getSingleValue(value) {
  if (Array.isArray(value)) {
    return value.find((v) => v && v.trim()) || "";
  }

  return value || "";
}

async function uploadFileToMonday({ itemId, columnId, file }) {
  const query = `
    mutation AddFile($file: File!) {
      add_file_to_column(
        item_id: ${itemId},
        column_id: "${columnId}",
        file: $file
      ) {
        id
      }
    }
  `;

  const formData = new FormData();
  formData.append("query", query);

  const blob = new Blob([file.buffer], { type: file.mimetype });
  formData.append("variables[file]", blob, file.originalname);

  const response = await fetch("https://api.monday.com/v2/file", {
    method: "POST",
    headers: {
      Authorization: process.env.MONDAY_API_TOKEN,
    },
    body: formData,
  });

  const data = await response.json();

  if (!response.ok || data.errors) {
    console.error("Monday file upload error:", JSON.stringify(data, null, 2));
    throw new Error("Monday file upload failed");
  }

  return data;
}

app.use(express.static(path.join(__dirname)));

async function geocodeAddress(address) {
  if (!address) return null;

  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=us&q=${encodeURIComponent(
    address
  )}`;

  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "NaturalStoneworksWebsite/1.0 contact@naturalstoneworks.com",
    },
  });

  const data = await response.json();

  if (!data || !data.length) return null;

  return {
    lat: data[0].lat,
    lng: data[0].lon,
    address,
  };
}

app.post("/api/intake", upload.any(), async (req, res) => {
  try {
    const body = req.body;

    const contactName = getSingleValue(body.fullName);

    console.log("INTAKE ROUTE HIT");
    console.log("FORM BODY:", body);

    const itemName =
      body.submittingAs === "Homeowner"
        ? `${contactName || "New Lead"} — ${
            body.projectAddress || "Project Address Missing"
          }`
        : `${body.companyName || "Company Name Missing"} — ${
            body.jobName || "Job Name Missing"
          }`;
    const geocodedProjectAddress = await geocodeAddress(body.projectAddress);

    console.log("GEOCODED ADDRESS:", geocodedProjectAddress);

    const columnValues = {
      dropdown_mm3cyspj: { labels: [body.submittingAs] },
      text_mm3ce1w6: body.companyName || "",
      phone_mm3c4r69: {
        phone: body.phone || "",
        countryShortName: "US",
      },
      email_mm3ctdg1: {
        email: body.email || "",
        text: body.email || "",
      },
      location_mm3cpyfb: geocodedProjectAddress || undefined,

      dropdown_mm3ccay9: body.projectStage
        ? { labels: [body.projectStage] }
        : undefined,
      dropdown_mm3qe018: body.floorLevel
        ? { labels: [body.floorLevel] }
        : undefined,
      long_text_mm3cgp1j: body.accessNotes || "",
      long_text_mm3cs195: body.scopeAndQuantities || "",
      long_text_mm3cv4hm: body.materialPreferences || "",
      date_mm3ca112: body.targetInstallDate
        ? { date: body.targetInstallDate }
        : undefined,
      dropdown_mm3qmrgm: body.dateFlexibility
        ? { labels: [body.dateFlexibility] }
        : undefined,
      dropdown_mm3ck8q7: body.budgetRange
        ? { labels: [body.budgetRange] }
        : undefined,
      dropdown_mm3cb0aa: body.source ? { labels: [body.source] } : undefined,
      long_text_mm3qeyfs: body.additionalNotes || "",
      color_mm3c515n: { label: "New" },
      color_mm3cm28a: { label: "Unrouted" },
    };

    Object.keys(columnValues).forEach((key) => {
      if (columnValues[key] === undefined) delete columnValues[key];
    });

    const result = await createMondayItem({
      boardId: "18413365631",
      groupId: "group_mm3cts0k",
      itemName,
      columnValues,
    });

    const itemId = result.data.create_item.id;

    for (const file of req.files || []) {
      await uploadFileToMonday({
        itemId,
        columnId: "file_mm3c33qs",
        file,
      });
    }

    res.json({
      success: true,
      mondayItemId: itemId,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "Intake submission failed" });
  }
});

app.get("/api/service-request-test", (req, res) => {
  res.json({ ok: true, route: "service request backend is live" });
});

app.post("/api/service-request", upload.any(), async (req, res) => {
  try {
    console.log("SERVICE REQUEST ROUTE HIT");
    console.log("SERVICE BODY:", req.body);

    const body = req.body;

    const contactName = getSingleValue(body.fullName);

    const geocodedServiceAddress = await geocodeAddress(body.serviceAddress);

    const itemName =
      body.customerType === "Homeowner"
        ? `${contactName || "Service Request"} — ${
            body.serviceAddress || "Service Address Missing"
          }`
        : `${body.companyName || "Company Name Missing"} — ${
            body.jobName || "Job Name Missing"
          }`;

    const columnValues = {
      dropdown_mm3cxsbq: { labels: [body.customerType] },
      text_mm3ca4mh: contactName,
      phone_mm3csrxc: {
        phone: body.phone || "",
        countryShortName: "US",
      },
      email_mm3ck0yg: {
        email: body.email || "",
        text: body.email || "",
      },
      location_mm3cb78j: geocodedServiceAddress || undefined,
      text_mm3cr07q: body.jobName || "",
      long_text_mm3cyw3d: body.description || "",
      color_mm3q67tk: body.urgency
        ? { label: body.urgency.split("—")[0].trim() }
        : undefined,
      color_mm3cfb3n: { label: "New" },
    };

    Object.keys(columnValues).forEach((key) => {
      if (columnValues[key] === undefined) delete columnValues[key];
    });

    const result = await createMondayItem({
      boardId: "18413370235",
      groupId: "group_mm3cs1vf",
      itemName,
      columnValues,
    });

    const itemId = result.data.create_item.id;

    for (const file of req.files || []) {
      await uploadFileToMonday({
        itemId,
        columnId: "file_mm3cypmr",
        file,
      });
    }

    res.json({
      success: true,
      mondayItemId: itemId,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      error: "Service request submission failed",
    });
  }
});

app.get("/api/homepage", async (req, res) => {
  try {
    const data = await sanityClient.fetch(homepageQuery);
    res.json(data);
  } catch (error) {
    console.error("Sanity homepage fetch failed:", error);
    res.status(500).json({
      success: false,
      error: "Sanity homepage fetch failed",
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Natural Stoneworks site running on port ${PORT}`);
});
