import mongoose from "mongoose";
import config from "../app/config";
import { TUniversity } from "../app/module/university/university.interface";
import University from "../app/module/university/university.model";
import { Country } from "../app/module/Country/country.model";

// Sample countries data
const countriesData = [
  {
    name: "United States",
    slug: "united-states",
    code: "US",
    phone_code: "+1",
    flag_url: "https://flagcdn.com/us.svg",
    is_active: true,
  },
  {
    name: "United Kingdom",
    slug: "united-kingdom",
    code: "GB",
    phone_code: "+44",
    flag_url: "https://flagcdn.com/gb.svg",
    is_active: true,
  },
  {
    name: "Canada",
    slug: "canada",
    code: "CA",
    phone_code: "+1",
    flag_url: "https://flagcdn.com/ca.svg",
    is_active: true,
  },
  {
    name: "Australia",
    slug: "australia",
    code: "AU",
    phone_code: "+61",
    flag_url: "https://flagcdn.com/au.svg",
    is_active: true,
  },
  {
    name: "Germany",
    slug: "germany",
    code: "DE",
    phone_code: "+49",
    flag_url: "https://flagcdn.com/de.svg",
    is_active: true,
  },
  {
    name: "France",
    slug: "france",
    code: "FR",
    phone_code: "+33",
    flag_url: "https://flagcdn.com/fr.svg",
    is_active: true,
  },
  {
    name: "Japan",
    slug: "japan",
    code: "JP",
    phone_code: "+81",
    flag_url: "https://flagcdn.com/jp.svg",
    is_active: true,
  },
  {
    name: "Bangladesh",
    slug: "bangladesh",
    code: "BD",
    phone_code: "+880",
    flag_url: "https://flagcdn.com/bd.svg",
    is_active: true,
  },
];

// Function to create universities data based on countries
const createUniversitiesData = (countries: any[]) => {
  const universitiesData = [];

  // Find specific countries
  const usa = countries.find((c) => c.code === "US");
  const uk = countries.find((c) => c.code === "GB");
  const canada = countries.find((c) => c.code === "CA");
  const australia = countries.find((c) => c.code === "AU");
  const germany = countries.find((c) => c.code === "DE");
  const france = countries.find((c) => c.code === "FR");
  const japan = countries.find((c) => c.code === "JP");
  const bangladesh = countries.find((c) => c.code === "BD");

  // USA Universities
  if (usa) {
    universitiesData.push(
      {
        name: "Harvard University",
        slug: "harvard-university",
        short_name: "Harvard",
        country: usa._id,
        city: "Cambridge",
        state_province: "Massachusetts",
        logo_url: "https://example.com/logos/harvard.png",
        banner_image_url: "https://example.com/banners/harvard.jpg",
        website_url: "https://www.harvard.edu",
        established_year: "1636",
        university_type: "private",
        accreditation: "NECHE",
        ranking_national: 1,
        ranking_international: 3,
        total_students: 23000,
        international_students: 5000,
        description:
          "Harvard University is a private Ivy League research university in Cambridge, Massachusetts.",
        facilities:
          "Libraries, Research Centers, Medical School, Business School, Law School",
        is_featured: true,
        is_active: true,
      },
      {
        name: "Stanford University",
        slug: "stanford-university",
        short_name: "Stanford",
        country: usa._id,
        city: "Stanford",
        state_province: "California",
        logo_url: "https://example.com/logos/stanford.png",
        banner_image_url: "https://example.com/banners/stanford.jpg",
        website_url: "https://www.stanford.edu",
        established_year: "1885",
        university_type: "private",
        accreditation: "WSCUC",
        ranking_national: 2,
        ranking_international: 5,
        total_students: 17000,
        international_students: 3500,
        description:
          "Stanford University is a private research university in Stanford, California.",
        facilities:
          "Engineering School, Medical School, Business School, Research Labs",
        is_featured: true,
        is_active: true,
      },
      {
        name: "Massachusetts Institute of Technology",
        slug: "mit",
        short_name: "MIT",
        country: usa._id,
        city: "Cambridge",
        state_province: "Massachusetts",
        logo_url: "https://example.com/logos/mit.png",
        banner_image_url: "https://example.com/banners/mit.jpg",
        website_url: "https://www.mit.edu",
        established_year: "1861",
        university_type: "private",
        accreditation: "NECHE",
        ranking_national: 3,
        ranking_international: 1,
        total_students: 11000,
        international_students: 3800,
        description:
          "MIT is a private research university in Cambridge, Massachusetts.",
        facilities:
          "Engineering Labs, Computer Science Department, Research Centers",
        is_featured: true,
        is_active: true,
      }
    );
  }

  // UK Universities
  if (uk) {
    universitiesData.push(
      {
        name: "University of Oxford",
        slug: "university-of-oxford",
        short_name: "Oxford",
        country: uk._id,
        city: "Oxford",
        state_province: "Oxfordshire",
        logo_url: "https://example.com/logos/oxford.png",
        banner_image_url: "https://example.com/banners/oxford.jpg",
        website_url: "https://www.ox.ac.uk",
        established_year: "1096",
        university_type: "public",
        accreditation: "QAA",
        ranking_national: 1,
        ranking_international: 2,
        total_students: 24000,
        international_students: 12000,
        description:
          "The University of Oxford is a collegiate research university in Oxford, England.",
        facilities: "Bodleian Library, Museums, Research Departments, Colleges",
        is_featured: true,
        is_active: true,
      },
      {
        name: "University of Cambridge",
        slug: "university-of-cambridge",
        short_name: "Cambridge",
        country: uk._id,
        city: "Cambridge",
        state_province: "Cambridgeshire",
        logo_url: "https://example.com/logos/cambridge.png",
        banner_image_url: "https://example.com/banners/cambridge.jpg",
        website_url: "https://www.cam.ac.uk",
        established_year: "1209",
        university_type: "public",
        accreditation: "QAA",
        ranking_national: 2,
        ranking_international: 4,
        total_students: 23000,
        international_students: 9000,
        description:
          "The University of Cambridge is a collegiate research university in Cambridge, England.",
        facilities: "Libraries, Research Labs, Colleges, Museums",
        is_featured: true,
        is_active: true,
      }
    );
  }

  // Canada Universities
  if (canada) {
    universitiesData.push({
      name: "University of Toronto",
      slug: "university-of-toronto",
      short_name: "U of T",
      country: canada._id,
      city: "Toronto",
      state_province: "Ontario",
      logo_url: "https://example.com/logos/uoft.png",
      banner_image_url: "https://example.com/banners/uoft.jpg",
      website_url: "https://www.utoronto.ca",
      established_year: "1827",
      university_type: "public",
      accreditation: "AUCC",
      ranking_national: 1,
      ranking_international: 25,
      total_students: 97000,
      international_students: 25000,
      description:
        "The University of Toronto is a public research university in Toronto, Ontario, Canada.",
      facilities:
        "Multiple Campuses, Research Centers, Medical School, Engineering Faculty",
      is_featured: true,
      is_active: true,
    });
  }

  // Australia Universities
  if (australia) {
    universitiesData.push({
      name: "University of Melbourne",
      slug: "university-of-melbourne",
      short_name: "Melbourne",
      country: australia._id,
      city: "Melbourne",
      state_province: "Victoria",
      logo_url: "https://example.com/logos/melbourne.png",
      banner_image_url: "https://example.com/banners/melbourne.jpg",
      website_url: "https://www.unimelb.edu.au",
      established_year: "1853",
      university_type: "public",
      accreditation: "TEQSA",
      ranking_national: 1,
      ranking_international: 35,
      total_students: 50000,
      international_students: 20000,
      description:
        "The University of Melbourne is a public research university located in Melbourne, Australia.",
      facilities:
        "Research Institutes, Libraries, Medical School, Engineering Faculty",
      is_featured: true,
      is_active: true,
    });
  }

  // Bangladesh Universities
  if (bangladesh) {
    universitiesData.push(
      {
        name: "University of Dhaka",
        slug: "university-of-dhaka",
        short_name: "DU",
        country: bangladesh._id,
        city: "Dhaka",
        state_province: "Dhaka",
        logo_url: "https://example.com/logos/du.png",
        banner_image_url: "https://example.com/banners/du.jpg",
        website_url: "https://www.du.ac.bd",
        established_year: "1921",
        university_type: "public",
        accreditation: "UGC Bangladesh",
        ranking_national: 1,
        ranking_international: 801,
        total_students: 37000,
        international_students: 1500,
        description:
          "The University of Dhaka is the oldest university in Bangladesh and one of the most prestigious.",
        facilities:
          "Central Library, Research Centers, Medical Faculty, Engineering Faculty",
        is_featured: true,
        is_active: true,
      },
      {
        name: "Bangladesh University of Engineering and Technology",
        slug: "buet",
        short_name: "BUET",
        country: bangladesh._id,
        city: "Dhaka",
        state_province: "Dhaka",
        logo_url: "https://example.com/logos/buet.png",
        banner_image_url: "https://example.com/banners/buet.jpg",
        website_url: "https://www.buet.ac.bd",
        established_year: "1876",
        university_type: "public",
        accreditation: "UGC Bangladesh",
        ranking_national: 2,
        ranking_international: 1001,
        total_students: 10000,
        international_students: 500,
        description:
          "BUET is the premier engineering university in Bangladesh.",
        facilities:
          "Engineering Labs, Research Centers, Computer Labs, Workshop",
        is_featured: true,
        is_active: true,
      }
    );
  }

  return universitiesData;
};

// Database connection function
const connectDB = async () => {
  try {
    const mongoURI = config.database_url as string;
    await mongoose.connect(mongoURI);
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
};

// Seeder function
const seedDatabase = async () => {
  try {
    await connectDB();

    console.log("🗑️  Clearing existing data...");
    // Clear existing data
    await University.deleteMany({});
    await Country.deleteMany({});

    console.log("🌍 Creating countries...");
    // Create countries
    const createdCountries = await Country.insertMany(countriesData);
    console.log(`✅ Created ${createdCountries.length} countries`);

    console.log("🏫 Creating universities...");
    // Create universities
    const universitiesData = createUniversitiesData(createdCountries);
    const createdUniversities = await University.insertMany(universitiesData);
    console.log(`✅ Created ${createdUniversities.length} universities`);

    console.log("🎉 Database seeding completed successfully!");

    // Display summary
    console.log("\n📊 Summary:");
    console.log(`Countries created: ${createdCountries.length}`);
    console.log(`Universities created: ${createdUniversities.length}`);

    // Display countries and their universities
    for (const country of createdCountries) {
      const universityCount = createdUniversities.filter(
        (uni) => uni.country.toString() === country._id.toString()
      ).length;
      console.log(`  ${country.name}: ${universityCount} universities`);
    }
  } catch (error) {
    console.error("❌ Error seeding database:", error);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
    process.exit(0);
  }
};

// Run the seeder if this file is executed directly
if (require.main === module) {
  seedDatabase();
}

export { seedDatabase, countriesData, createUniversitiesData };
