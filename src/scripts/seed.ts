import mongoose from "mongoose";
import config from "../app/config";
import { Country } from "../app/module/Country/country.model";
import University from "../app/module/university/university.model";
import { FieldCategory } from "../app/module/fieldCategory/fieldCategory.model"; // Adjust path as needed
import { Program } from "../app/module/program/program.mode";
import slugify from "slugify";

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

// Sample field categories data
const fieldCategoriesData = [
  {
    name: "Computer Science & IT",
    slug: "computer-science-it",
    description:
      "Programs related to computer science, software engineering, and information technology.",
    parent: null,
    is_active: true,
  },
  {
    name: "Business & Management",
    slug: "business-management",
    description:
      "Programs covering business administration, management, and economics.",
    parent: null,
    is_active: true,
  },
  {
    name: "Engineering",
    slug: "engineering",
    description:
      "Programs in various engineering disciplines such as mechanical, electrical, and civil.",
    parent: null,
    is_active: true,
  },
  {
    name: "Medicine & Health",
    slug: "medicine-health",
    description:
      "Programs related to medical sciences, healthcare, and public health.",
    parent: null,
    is_active: true,
  },
];

// Function to create universities data based on countries
const createUniversitiesData = (countries: any[]) => {
  const universitiesData = [];

  const usa = countries.find((c) => c.code === "US");
  const uk = countries.find((c) => c.code === "GB");
  const canada = countries.find((c) => c.code === "CA");
  const australia = countries.find((c) => c.code === "AU");
  const bangladesh = countries.find((c) => c.code === "BD");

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

// Function to create programs data based on universities and field categories
const createProgramsData = (universities: any[], categories: any[]) => {
  const programsData = [];

  // Find universities
  const harvard = universities.find((u) => u.slug === "harvard-university");
  const stanford = universities.find((u) => u.slug === "stanford-university");
  const mit = universities.find((u) => u.slug === "mit");
  const oxford = universities.find((u) => u.slug === "university-of-oxford");
  const cambridge = universities.find(
    (u) => u.slug === "university-of-cambridge"
  );
  const toronto = universities.find((u) => u.slug === "university-of-toronto");
  const melbourne = universities.find(
    (u) => u.slug === "university-of-melbourne"
  );
  const dhaka = universities.find((u) => u.slug === "university-of-dhaka");
  const buet = universities.find((u) => u.slug === "buet");

  // Find categories
  const computerScience = categories.find(
    (c) => c.slug === "computer-science-it"
  );
  const business = categories.find((c) => c.slug === "business-management");
  const engineering = categories.find((c) => c.slug === "engineering");
  const medicine = categories.find((c) => c.slug === "medicine-health");

  // Harvard Programs
  if (harvard && computerScience && business && medicine && engineering) {
    programsData.push(
      {
        name: "Master of Science in Computer Science",
        concentration: "Artificial Intelligence",
        university: harvard._id,
        degree_type: "master",
        category: computerScience._id,
        description:
          "A comprehensive program focusing on advanced computer science topics with a specialization in AI.",
        overview:
          "This program offers in-depth study of machine learning, data science, and AI applications.",
        duration_months: 24,
        duration_display: "2 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 60,
        application_fee: 100,
        tuition_fee_local: 40000,
        tuition_fee_international: 50000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.7, minScore: 3.5 },
        process_time: 60,
        work_permit: "Optional Practical Training (OPT) available",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree in a related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.0",
            reading: "6.5",
            writing: "6.5",
            listening: "6.5",
            speaking: "6.5",
          },
        ],
      },
      {
        name: "Master of Business Administration",
        concentration: "Strategic Management",
        university: harvard._id,
        degree_type: "master",
        category: business._id,
        description:
          "An MBA program designed to develop leadership and strategic management skills.",
        overview: "Focuses on business strategy, finance, and leadership.",
        duration_months: 24,
        duration_display: "2 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 72,
        application_fee: 150,
        tuition_fee_local: 60000,
        tuition_fee_international: 73000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.8, minScore: 3.5 },
        process_time: 90,
        work_permit: "Optional Practical Training (OPT) available",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "Any bachelor’s degree.",
            mandatory: true,
          },
          {
            type: "professional",
            name: "Work Experience",
            description: "Minimum 2 years of work experience.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "TOEFL",
            overall_score: "100",
            reading: "25",
            writing: "25",
            listening: "25",
            speaking: "25",
          },
        ],
      },
      {
        name: "Bachelor of Arts in Economics",
        concentration: "",
        university: harvard._id,
        degree_type: "bachelor",
        category: business._id,
        description:
          "An undergraduate program exploring economic theory and applications.",
        overview: "Covers microeconomics, macroeconomics, and econometrics.",
        duration_months: 48,
        duration_display: "4 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 120,
        application_fee: 75,
        tuition_fee_local: 45000,
        tuition_fee_international: 52000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.6, minScore: 3.3 },
        process_time: 45,
        work_permit: "Optional Practical Training (OPT) available",
        admission_requirements: [
          {
            type: "academic",
            name: "High School Diploma",
            description: "High school diploma with strong grades.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.0",
            reading: "6.5",
            writing: "6.5",
            listening: "6.5",
            speaking: "6.5",
          },
        ],
      },
      {
        name: "Doctor of Medicine (MD)",
        concentration: "",
        university: harvard._id,
        degree_type: "phd",
        category: medicine._id,
        description:
          "A professional doctorate program for aspiring medical practitioners.",
        overview:
          "Advanced training in clinical practice and medical research.",
        duration_months: 48,
        duration_display: "4 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 120,
        application_fee: 100,
        tuition_fee_local: 55000,
        tuition_fee_international: 65000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.9, minScore: 3.7 },
        process_time: 90,
        work_permit: "Optional Practical Training (OPT) available",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree in a related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "TOEFL",
            overall_score: "100",
            reading: "25",
            writing: "25",
            listening: "25",
            speaking: "25",
          },
        ],
      },
      {
        name: "Certificate in Data Science",
        concentration: "",
        university: harvard._id,
        degree_type: "certificate",
        category: computerScience._id,
        description:
          "A short-term program focusing on data science fundamentals.",
        overview:
          "Covers data analysis, visualization, and machine learning basics.",
        duration_months: 6,
        duration_display: "6 months",
        study_mode: "part-time",
        attendance_type: "online",
        language_of_instruction: "English",
        total_credits: 15,
        application_fee: 50,
        tuition_fee_local: 10000,
        tuition_fee_international: 12000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "total",
        intake_months: [1, 9],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.0, minScore: 2.8 },
        process_time: 30,
        work_permit: "Not applicable",
        admission_requirements: [
          {
            type: "academic",
            name: "High School Diploma",
            description: "High school diploma or equivalent.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.5",
            reading: "6.0",
            writing: "6.0",
            listening: "6.0",
            speaking: "6.0",
          },
        ],
      }
    );
  }

  // Stanford Programs
  if (stanford && computerScience && engineering && business) {
    programsData.push(
      {
        name: "Bachelor of Science in Computer Science",
        concentration: "Software Engineering",
        university: stanford._id,
        degree_type: "bachelor",
        category: computerScience._id,
        description:
          "A comprehensive undergraduate program in computer science with a focus on software engineering.",
        overview: "Covers programming, algorithms, and software development.",
        duration_months: 48,
        duration_display: "4 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 120,
        application_fee: 90,
        tuition_fee_local: 45000,
        tuition_fee_international: 55000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.6, minScore: 3.3 },
        process_time: 45,
        work_permit: "Optional Practical Training (OPT) available",
        admission_requirements: [
          {
            type: "academic",
            name: "High School Diploma",
            description:
              "High school diploma with strong math and science grades.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.0",
            reading: "6.5",
            writing: "6.5",
            listening: "6.5",
            speaking: "6.5",
          },
        ],
      },
      {
        name: "Master of Science in Electrical Engineering",
        concentration: "Signal Processing",
        university: stanford._id,
        degree_type: "master",
        category: engineering._id,
        description:
          "A graduate program focusing on electrical engineering and signal processing.",
        overview:
          "Covers advanced signal processing techniques and applications.",
        duration_months: 24,
        duration_display: "2 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 60,
        application_fee: 100,
        tuition_fee_local: 48000,
        tuition_fee_international: 56000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.7, minScore: 3.5 },
        process_time: 60,
        work_permit: "Optional Practical Training (OPT) available",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree in engineering or related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "TOEFL",
            overall_score: "100",
            reading: "25",
            writing: "25",
            listening: "25",
            speaking: "25",
          },
        ],
      },
      {
        name: "Executive MBA",
        concentration: "",
        university: stanford._id,
        degree_type: "master",
        category: business._id,
        description: "An MBA program designed for experienced professionals.",
        overview: "Focuses on leadership, strategy, and global business.",
        duration_months: 20,
        duration_display: "20 months",
        study_mode: "part-time",
        attendance_type: "hybrid",
        language_of_instruction: "English",
        total_credits: 60,
        application_fee: 200,
        tuition_fee_local: 70000,
        tuition_fee_international: 80000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "total",
        intake_months: [6],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.5, minScore: 3.2 },
        process_time: 90,
        work_permit: "Optional Practical Training (OPT) available",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "Any bachelor’s degree.",
            mandatory: true,
          },
          {
            type: "professional",
            name: "Work Experience",
            description: "Minimum 5 years of work experience.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "TOEFL",
            overall_score: "100",
            reading: "25",
            writing: "25",
            listening: "25",
            speaking: "25",
          },
        ],
      },
      {
        name: "PhD in Computer Science",
        concentration: "Data Science",
        university: stanford._id,
        degree_type: "phd",
        category: computerScience._id,
        description:
          "A research-intensive program in computer science focusing on data science.",
        overview:
          "Advanced research in data analysis, machine learning, and big data.",
        duration_months: 60,
        duration_display: "5 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 90,
        application_fee: 125,
        tuition_fee_local: 40000,
        tuition_fee_international: 50000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.8, minScore: 3.6 },
        process_time: 90,
        work_permit: "Optional Practical Training (OPT) available",
        admission_requirements: [
          {
            type: "academic",
            name: "Master’s Degree",
            description: "A master’s degree in a related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.0",
            reading: "6.5",
            writing: "6.5",
            listening: "6.5",
            speaking: "6.5",
          },
        ],
      },
      {
        name: "Diploma in Cybersecurity",
        concentration: "",
        university: stanford._id,
        degree_type: "diploma",
        category: computerScience._id,
        description:
          "A program focusing on cybersecurity principles and practices.",
        overview: "Covers network security, cryptography, and ethical hacking.",
        duration_months: 12,
        duration_display: "1 year",
        study_mode: "part-time",
        attendance_type: "online",
        language_of_instruction: "English",
        total_credits: 30,
        application_fee: 50,
        tuition_fee_local: 15000,
        tuition_fee_international: 18000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "total",
        intake_months: [1, 9],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.2, minScore: 3.0 },
        process_time: 30,
        work_permit: "Not applicable",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree or equivalent.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.5",
            reading: "6.0",
            writing: "6.0",
            listening: "6.0",
            speaking: "6.0",
          },
        ],
      }
    );
  }

  // MIT Programs
  if (mit && engineering && computerScience && medicine) {
    programsData.push(
      {
        name: "Master of Science in Mechanical Engineering",
        concentration: "Robotics",
        university: mit._id,
        degree_type: "master",
        category: engineering._id,
        description:
          "Advanced study in mechanical engineering with a focus on robotics.",
        overview: "Covers robotics design, control systems, and automation.",
        duration_months: 24,
        duration_display: "2 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 66,
        application_fee: 75,
        tuition_fee_local: 50000,
        tuition_fee_international: 55000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.7, minScore: 3.5 },
        process_time: 60,
        work_permit: "Optional Practical Training (OPT) available",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree in engineering or related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "TOEFL",
            overall_score: "100",
            reading: "25",
            writing: "25",
            listening: "25",
            speaking: "25",
          },
        ],
      },
      {
        name: "Bachelor of Science in Bioengineering",
        concentration: "",
        university: mit._id,
        degree_type: "bachelor",
        category: medicine._id,
        description:
          "An undergraduate program combining biology and engineering principles.",
        overview:
          "Focuses on biomedical devices, tissue engineering, and bioinformatics.",
        duration_months: 48,
        duration_display: "4 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 120,
        application_fee: 75,
        tuition_fee_local: 48000,
        tuition_fee_international: 53000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.6, minScore: 3.3 },
        process_time: 45,
        work_permit: "Optional Practical Training (OPT) available",
        admission_requirements: [
          {
            type: "academic",
            name: "High School Diploma",
            description: "High school diploma with strong science grades.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.0",
            reading: "6.5",
            writing: "6.5",
            listening: "6.5",
            speaking: "6.5",
          },
        ],
      },
      {
        name: "PhD in Artificial Intelligence",
        concentration: "",
        university: mit._id,
        degree_type: "phd",
        category: computerScience._id,
        description:
          "A research-focused program in artificial intelligence and machine learning.",
        overview:
          "Advanced research in AI algorithms, neural networks, and applications.",
        duration_months: 60,
        duration_display: "5 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 90,
        application_fee: 100,
        tuition_fee_local: 40000,
        tuition_fee_international: 50000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.8, minScore: 3.6 },
        process_time: 90,
        work_permit: "Optional Practical Training (OPT) available",
        admission_requirements: [
          {
            type: "academic",
            name: "Master’s Degree",
            description: "A master’s degree in a related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "TOEFL",
            overall_score: "100",
            reading: "25",
            writing: "25",
            listening: "25",
            speaking: "25",
          },
        ],
      },
      {
        name: "Certificate in Machine Learning",
        concentration: "",
        university: mit._id,
        degree_type: "certificate",
        category: computerScience._id,
        description:
          "A short-term program focusing on machine learning techniques.",
        overview:
          "Covers supervised and unsupervised learning, neural networks, and applications.",
        duration_months: 6,
        duration_display: "6 months",
        study_mode: "part-time",
        attendance_type: "online",
        language_of_instruction: "English",
        total_credits: 15,
        application_fee: 50,
        tuition_fee_local: 12000,
        tuition_fee_international: 15000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "total",
        intake_months: [1, 9],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.0, minScore: 2.8 },
        process_time: 30,
        work_permit: "Not applicable",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree or equivalent.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.5",
            reading: "6.0",
            writing: "6.0",
            listening: "6.0",
            speaking: "6.0",
          },
        ],
      },
      {
        name: "Master of Engineering in Civil Engineering",
        concentration: "Structural Engineering",
        university: mit._id,
        degree_type: "master",
        category: engineering._id,
        description:
          "A graduate program focusing on civil engineering and structural design.",
        overview: "Covers advanced structural analysis and design techniques.",
        duration_months: 24,
        duration_display: "2 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 66,
        application_fee: 75,
        tuition_fee_local: 50000,
        tuition_fee_international: 55000,
        tuition_fee_currency: "USD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.7, minScore: 3.5 },
        process_time: 60,
        work_permit: "Optional Practical Training (OPT) available",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree in engineering or related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "TOEFL",
            overall_score: "100",
            reading: "25",
            writing: "25",
            listening: "25",
            speaking: "25",
          },
        ],
      }
    );
  }

  // Oxford Programs
  if (oxford && medicine && business && computerScience) {
    programsData.push(
      {
        name: "Bachelor of Medicine, Bachelor of Surgery (MBBS)",
        concentration: "",
        university: oxford._id,
        degree_type: "bachelor",
        category: medicine._id,
        description:
          "A prestigious medical program preparing students for a career in medicine.",
        overview:
          "Covers clinical practice, medical sciences, and patient care.",
        duration_months: 72,
        duration_display: "6 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 180,
        application_fee: 75,
        tuition_fee_local: 9000,
        tuition_fee_international: 35000,
        tuition_fee_currency: "GBP",
        tuition_fee_period: "per_year",
        intake_months: [10],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.8, minScore: 3.5 },
        process_time: 90,
        work_permit: "Post-study work visa available",
        admission_requirements: [
          {
            type: "academic",
            name: "A-Levels",
            description: "A-levels with high grades in sciences.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.5",
            reading: "7.0",
            writing: "7.0",
            listening: "7.0",
            speaking: "7.0",
          },
        ],
      },
      {
        name: "Master of Science in Financial Economics",
        concentration: "",
        university: oxford._id,
        degree_type: "master",
        category: business._id,
        description:
          "A graduate program focusing on financial economics and quantitative methods.",
        overview:
          "Covers financial markets, econometrics, and investment strategies.",
        duration_months: 12,
        duration_display: "1 year",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 48,
        application_fee: 75,
        tuition_fee_local: 20000,
        tuition_fee_international: 35000,
        tuition_fee_currency: "GBP",
        tuition_fee_period: "per_year",
        intake_months: [10],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.7, minScore: 3.5 },
        process_time: 60,
        work_permit: "Post-study work visa available",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree in economics or related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.5",
            reading: "7.0",
            writing: "7.0",
            listening: "7.0",
            speaking: "7.0",
          },
        ],
      },
      {
        name: "PhD in Computer Science",
        concentration: "Quantum Computing",
        university: oxford._id,
        degree_type: "phd",
        category: computerScience._id,
        description:
          "A research-focused program in computer science with an emphasis on quantum computing.",
        overview:
          "Advanced research in quantum algorithms and computing systems.",
        duration_months: 48,
        duration_display: "4 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 90,
        application_fee: 75,
        tuition_fee_local: 10000,
        tuition_fee_international: 28000,
        tuition_fee_currency: "GBP",
        tuition_fee_period: "per_year",
        intake_months: [10],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.8, minScore: 3.6 },
        process_time: 90,
        work_permit: "Post-study work visa available",
        admission_requirements: [
          {
            type: "academic",
            name: "Master’s Degree",
            description: "A master’s degree in a related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.5",
            reading: "7.0",
            writing: "7.0",
            listening: "7.0",
            speaking: "7.0",
          },
        ],
      },
      {
        name: "Diploma in Global Health",
        concentration: "",
        university: oxford._id,
        degree_type: "diploma",
        category: medicine._id,
        description:
          "A program focusing on global health challenges and solutions.",
        overview:
          "Covers epidemiology, health policy, and global health systems.",
        duration_months: 12,
        duration_display: "1 year",
        study_mode: "part-time",
        attendance_type: "hybrid",
        language_of_instruction: "English",
        total_credits: 30,
        application_fee: 50,
        tuition_fee_local: 8000,
        tuition_fee_international: 15000,
        tuition_fee_currency: "GBP",
        tuition_fee_period: "total",
        intake_months: [10],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.2, minScore: 3.0 },
        process_time: 30,
        work_permit: "Not applicable",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree or equivalent.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.0",
            reading: "6.5",
            writing: "6.5",
            listening: "6.5",
            speaking: "6.5",
          },
        ],
      },
      {
        name: "Bachelor of Arts in Business Studies",
        concentration: "",
        university: oxford._id,
        degree_type: "bachelor",
        category: business._id,
        description:
          "An undergraduate program in business studies and management.",
        overview: "Covers business fundamentals, marketing, and finance.",
        duration_months: 36,
        duration_display: "3 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 120,
        application_fee: 75,
        tuition_fee_local: 9000,
        tuition_fee_international: 30000,
        tuition_fee_currency: "GBP",
        tuition_fee_period: "per_year",
        intake_months: [10],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.6, minScore: 3.3 },
        process_time: 45,
        work_permit: "Post-study work visa available",
        admission_requirements: [
          {
            type: "academic",
            name: "A-Levels",
            description: "A-levels with strong grades.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.0",
            reading: "6.5",
            writing: "6.5",
            listening: "6.5",
            speaking: "6.5",
          },
        ],
      }
    );
  }

  // Cambridge Programs
  if (cambridge && computerScience && engineering && business) {
    programsData.push(
      {
        name: "Master of Philosophy in Advanced Computer Science",
        concentration: "Machine Learning",
        university: cambridge._id,
        degree_type: "master",
        category: computerScience._id,
        description:
          "An advanced program focusing on cutting-edge computer science research.",
        overview: "Specializes in machine learning and data science.",
        duration_months: 12,
        duration_display: "1 year",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 48,
        application_fee: 75,
        tuition_fee_local: 12000,
        tuition_fee_international: 30000,
        tuition_fee_currency: "GBP",
        tuition_fee_period: "per_year",
        intake_months: [10],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.7, minScore: 3.5 },
        process_time: 60,
        work_permit: "Post-study work visa available",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description:
              "A bachelor’s degree in computer science or related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.5",
            reading: "7.0",
            writing: "7.0",
            listening: "7.0",
            speaking: "7.0",
          },
        ],
      },
      {
        name: "Bachelor of Engineering",
        concentration: "Civil Engineering",
        university: cambridge._id,
        degree_type: "bachelor",
        category: engineering._id,
        description: "An undergraduate program in civil engineering.",
        overview:
          "Covers structural engineering, geotechnical engineering, and construction.",
        duration_months: 48,
        duration_display: "4 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 120,
        application_fee: 75,
        tuition_fee_local: 9000,
        tuition_fee_international: 32000,
        tuition_fee_currency: "GBP",
        tuition_fee_period: "per_year",
        intake_months: [10],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.6, minScore: 3.3 },
        process_time: 45,
        work_permit: "Post-study work visa available",
        admission_requirements: [
          {
            type: "academic",
            name: "A-Levels",
            description: "A-levels with high grades in math and physics.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.5",
            reading: "7.0",
            writing: "7.0",
            listening: "7.0",
            speaking: "7.0",
          },
        ],
      },
      {
        name: "Master of Business Administration",
        concentration: "Entrepreneurship",
        university: cambridge._id,
        degree_type: "master",
        category: business._id,
        description:
          "An MBA program with a focus on entrepreneurship and innovation.",
        overview:
          "Prepares students for starting and managing innovative businesses.",
        duration_months: 12,
        duration_display: "1 year",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 48,
        application_fee: 150,
        tuition_fee_local: 20000,
        tuition_fee_international: 35000,
        tuition_fee_currency: "GBP",
        tuition_fee_period: "per_year",
        intake_months: [10],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: "3.7", minScore: "3.5" },
        process_time: 90,
        work_permit: "Post-study work visa available",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "Any bachelor’s degree.",
            mandatory: true,
          },
          {
            type: "professional",
            name: "Work Experience",
            description: "Minimum 3 years of work experience.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.5",
            reading: "7.0",
            writing: "7.0",
            listening: "7.0",
            speaking: "7.0",
          },
        ],
      },
      {
        name: "PhD in Engineering",
        concentration: "Aerospace Engineering",
        university: cambridge._id,
        degree_type: "phd",
        category: engineering._id,
        description: "A research-focused program in aerospace engineering.",
        overview:
          "Advanced research in aerodynamics, propulsion, and aerospace systems.",
        duration_months: 48,
        duration_display: "4 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 90,
        application_fee: 75,
        tuition_fee_local: 10000,
        tuition_fee_international: 28000,
        tuition_fee_currency: "GBP",
        tuition_fee_period: "per_year",
        intake_months: [10],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.8, minScore: 3.6 },
        process_time: 90,
        work_permit: "Post-study work visa available",
        admission_requirements: [
          {
            type: "academic",
            name: "Master’s Degree",
            description: "A master’s degree in engineering or related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.5",
            reading: "7.0",
            writing: "7.0",
            listening: "7.0",
            speaking: "7.0",
          },
        ],
      },
      {
        name: "Certificate in Data Analytics",
        concentration: "",
        university: cambridge._id,
        degree_type: "certificate",
        category: computerScience._id,
        description:
          "A short-term program focusing on data analytics techniques.",
        overview:
          "Covers data analysis, visualization, and statistical methods.",
        duration_months: 6,
        duration_display: "6 months",
        study_mode: "part-time",
        attendance_type: "online",
        language_of_instruction: "English",
        total_credits: 15,
        application_fee: 50,
        tuition_fee_local: 8000,
        tuition_fee_international: 12000,
        tuition_fee_currency: "GBP",
        tuition_fee_period: "total",
        intake_months: [1, 10],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.0, minScore: 2.8 },
        process_time: 30,
        work_permit: "Not applicable",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree or equivalent.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.0",
            reading: "6.5",
            writing: "6.5",
            listening: "6.5",
            speaking: "6.5",
          },
        ],
      }
    );
  }

  // Toronto Programs
  if (toronto && business && computerScience && medicine) {
    programsData.push(
      {
        name: "Master of Business Administration",
        concentration: "Finance",
        university: toronto._id,
        degree_type: "master",
        category: business._id,
        description:
          "An MBA program with a focus on finance and business strategy.",
        overview:
          "Prepares students for leadership roles in finance and consulting.",
        duration_months: 24,
        duration_display: "2 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 72,
        application_fee: 125,
        tuition_fee_local: 45000,
        tuition_fee_international: 60000,
        tuition_fee_currency: "CAD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.5, minScore: 3.2 },
        process_time: 90,
        work_permit: "Post-Graduate Work Permit (PGWP) available",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "Any bachelor’s degree.",
            mandatory: true,
          },
          {
            type: "professional",
            name: "Work Experience",
            description: "Minimum 2 years of work experience.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "TOEFL",
            overall_score: "100",
            reading: "22",
            writing: "22",
            listening: "22",
            speaking: "22",
          },
        ],
      },
      {
        name: "Bachelor of Science in Computer Science",
        concentration: "Data Science",
        university: toronto._id,
        degree_type: "bachelor",
        category: computerScience._id,
        description:
          "An undergraduate program focusing on computer science and data science.",
        overview:
          "Covers programming, algorithms, and data analysis techniques.",
        duration_months: 48,
        duration_display: "4 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 120,
        application_fee: 100,
        tuition_fee_local: 40000,
        tuition_fee_international: 55000,
        tuition_fee_currency: "CAD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.5, minScore: 3.2 },
        process_time: 45,
        work_permit: "Post-Graduate Work Permit (PGWP) available",
        admission_requirements: [
          {
            type: "academic",
            name: "High School Diploma",
            description: "High school diploma with strong math grades.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.5",
            reading: "6.0",
            writing: "6.0",
            listening: "6.0",
            speaking: "6.0",
          },
        ],
      },
      {
        name: "Master of Public Health",
        concentration: "",
        university: toronto._id,
        degree_type: "master",
        category: medicine._id,
        description:
          "A graduate program focusing on public health and epidemiology.",
        overview:
          "Covers health policy, disease prevention, and community health.",
        duration_months: 24,
        duration_display: "2 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 60,
        application_fee: 120,
        tuition_fee_local: 30000,
        tuition_fee_international: 45000,
        tuition_fee_currency: "CAD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.5, minScore: 3.2 },
        process_time: 60,
        work_permit: "Post-Graduate Work Permit (PGWP) available",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree in a related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "TOEFL",
            overall_score: "100",
            reading: "22",
            writing: "22",
            listening: "22",
            speaking: "22",
          },
        ],
      },
      {
        name: "PhD in Management",
        concentration: "Organizational Behavior",
        university: toronto._id,
        degree_type: "phd",
        category: business._id,
        description:
          "A research-focused program in management and organizational behavior.",
        overview:
          "Advanced research in leadership, organizational theory, and human resources.",
        duration_months: 60,
        duration_display: "5 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 90,
        application_fee: 125,
        tuition_fee_local: 30000,
        tuition_fee_international: 40000,
        tuition_fee_currency: "CAD",
        tuition_fee_period: "per_year",
        intake_months: [9],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.7, minScore: 3.5 },
        process_time: 90,
        work_permit: "Post-Graduate Work Permit (PGWP) available",
        admission_requirements: [
          {
            type: "academic",
            name: "Master’s Degree",
            description: "A master’s degree in a related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "TOEFL",
            overall_score: "100",
            reading: "22",
            writing: "22",
            listening: "22",
            speaking: "22",
          },
        ],
      },
      {
        name: "Diploma in Health Informatics",
        concentration: "",
        university: toronto._id,
        degree_type: "diploma",
        category: medicine._id,
        description:
          "A program focusing on health informatics and data management.",
        overview:
          "Covers health IT systems, data analysis, and healthcare delivery.",
        duration_months: 12,
        duration_display: "1 year",
        study_mode: "part-time",
        attendance_type: "online",
        language_of_instruction: "English",
        total_credits: 30,
        application_fee: 75,
        tuition_fee_local: 15000,
        tuition_fee_international: 20000,
        tuition_fee_currency: "CAD",
        tuition_fee_period: "total",
        intake_months: [1, 9],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.2, minScore: 3.0 },
        process_time: 30,
        work_permit: "Not applicable",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree or equivalent.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.5",
            reading: "6.0",
            writing: "6.0",
            listening: "6.0",
            speaking: "6.0",
          },
        ],
      }
    );
  }

  // Melbourne Programs
  if (melbourne && medicine && engineering && business) {
    programsData.push(
      {
        name: "Doctor of Medicine (MD)",
        concentration: "",
        university: melbourne._id,
        degree_type: "phd",
        category: medicine._id,
        description:
          "A professional doctorate program for medical practitioners.",
        overview:
          "Advanced training in clinical practice and medical research.",
        duration_months: 48,
        duration_display: "4 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 120,
        application_fee: 100,
        tuition_fee_local: 50000,
        tuition_fee_international: 80000,
        tuition_fee_currency: "AUD",
        tuition_fee_period: "per_year",
        intake_months: [2, 7],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.8, minScore: 3.5 },
        process_time: 90,
        work_permit: "Post-Study Work Visa (Temporary Graduate Visa)",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree in a related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "7.0",
            reading: "6.5",
            writing: "6.5",
            listening: "6.5",
            speaking: "6.5",
          },
        ],
      },
      {
        name: "Master of Engineering in Biomedical Engineering",
        concentration: "",
        university: melbourne._id,
        degree_type: "master",
        category: engineering._id,
        description: "A graduate program in biomedical engineering.",
        overview:
          "Covers medical devices, biomechanics, and tissue engineering.",
        duration_months: 24,
        duration_display: "2 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 60,
        application_fee: 100,
        tuition_fee_local: 40000,
        tuition_fee_international: 60000,
        tuition_fee_currency: "AUD",
        tuition_fee_period: "per_year",
        intake_months: [2, 7],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.5, minScore: 3.2 },
        process_time: 60,
        work_permit: "Post-Study Work Visa (Temporary Graduate Visa)",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree in engineering or related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.5",
            reading: "6.0",
            writing: "6.0",
            listening: "6.0",
            speaking: "6.0",
          },
        ],
      },
      {
        name: "Bachelor of Commerce",
        concentration: "Marketing",
        university: melbourne._id,
        degree_type: "bachelor",
        category: business._id,
        description:
          "An undergraduate program in commerce with a focus on marketing.",
        overview:
          "Covers marketing strategies, consumer behavior, and business analytics.",
        duration_months: 36,
        duration_display: "3 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 120,
        application_fee: 100,
        tuition_fee_local: 35000,
        tuition_fee_international: 50000,
        tuition_fee_currency: "AUD",
        tuition_fee_period: "per_year",
        intake_months: [2, 7],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.5, minScore: 3.2 },
        process_time: 45,
        work_permit: "Post-Study Work Visa (Temporary Graduate Visa)",
        admission_requirements: [
          {
            type: "academic",
            name: "High School Diploma",
            description: "High school diploma with strong grades.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.5",
            reading: "6.0",
            writing: "6.0",
            listening: "6.0",
            speaking: "6.0",
          },
        ],
      },
      {
        name: "Certificate in Public Health",
        concentration: "",
        university: melbourne._id,
        degree_type: "certificate",
        category: medicine._id,
        description:
          "A short-term program focusing on public health principles.",
        overview:
          "Covers epidemiology, health promotion, and community health.",
        duration_months: 6,
        duration_display: "6 months",
        study_mode: "part-time",
        attendance_type: "online",
        language_of_instruction: "English",
        total_credits: 15,
        application_fee: 50,
        tuition_fee_local: 10000,
        tuition_fee_international: 15000,
        tuition_fee_currency: "AUD",
        tuition_fee_period: "total",
        intake_months: [2, 7],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.0, minScore: 2.8 },
        process_time: 30,
        work_permit: "Not applicable",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree or equivalent.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.5",
            reading: "6.0",
            writing: "6.0",
            listening: "6.0",
            speaking: "6.0",
          },
        ],
      },
      {
        name: "PhD in Business and Economics",
        concentration: "",
        university: melbourne._id,
        degree_type: "phd",
        category: business._id,
        description: "A research-focused program in business and economics.",
        overview:
          "Advanced research in economic theory, finance, and business strategy.",
        duration_months: 48,
        duration_display: "4 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 90,
        application_fee: 100,
        tuition_fee_local: 35000,
        tuition_fee_international: 50000,
        tuition_fee_currency: "AUD",
        tuition_fee_period: "per_year",
        intake_months: [2, 7],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "gpa", score: 3.7, minScore: 3.5 },
        process_time: 90,
        work_permit: "Post-Study Work Visa (Temporary Graduate Visa)",
        admission_requirements: [
          {
            type: "academic",
            name: "Master’s Degree",
            description: "A master’s degree in a related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.5",
            reading: "6.0",
            writing: "6.0",
            listening: "6.0",
            speaking: "6.0",
          },
        ],
      }
    );
  }

  // Dhaka Programs
  if (dhaka && engineering && business && computerScience) {
    programsData.push(
      {
        name: "Bachelor of Science in Civil Engineering",
        concentration: "Structural Engineering",
        university: dhaka._id,
        degree_type: "bachelor",
        category: engineering._id,
        description:
          "An undergraduate program focusing on civil engineering principles.",
        overview:
          "Covers structural design, construction, and infrastructure development.",
        duration_months: 48,
        duration_display: "4 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 140,
        application_fee: 50,
        tuition_fee_local: 200000,
        tuition_fee_international: 3000,
        tuition_fee_currency: "BDT",
        tuition_fee_period: "per_year",
        intake_months: [1, 7],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "cgpa", score: 3.5, minScore: 3.0 },
        process_time: 30,
        work_permit: "Limited work permit options",
        admission_requirements: [
          {
            type: "academic",
            name: "HSC",
            description: "Higher Secondary Certificate with strong grades.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.0",
            reading: "5.5",
            writing: "5.5",
            listening: "5.5",
            speaking: "5.5",
          },
        ],
      },
      {
        name: "Master of Business Administration",
        concentration: "Marketing",
        university: dhaka._id,
        degree_type: "master",
        category: business._id,
        description: "An MBA program focusing on marketing strategies.",
        overview:
          "Covers marketing management, consumer behavior, and branding.",
        duration_months: 24,
        duration_display: "2 years",
        study_mode: "part-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 60,
        application_fee: 50,
        tuition_fee_local: 150000,
        tuition_fee_international: 2500,
        tuition_fee_currency: "BDT",
        tuition_fee_period: "per_year",
        intake_months: [1, 7],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "cgpa", score: 3.2, minScore: 3.0 },
        process_time: 45,
        work_permit: "Limited work permit options",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "Any bachelor’s degree.",
            mandatory: true,
          },
          {
            type: "professional",
            name: "Work Experience",
            description: "Minimum 2 years of work experience.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.0",
            reading: "5.5",
            writing: "5.5",
            listening: "5.5",
            speaking: "5.5",
          },
        ],
      },
      {
        name: "Bachelor of Science in Computer Science",
        concentration: "Software Development",
        university: dhaka._id,
        degree_type: "bachelor",
        category: computerScience._id,
        description:
          "An undergraduate program in computer science focusing on software development.",
        overview:
          "Covers programming, software engineering, and system design.",
        duration_months: 48,
        duration_display: "4 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 140,
        application_fee: 50,
        tuition_fee_local: 180000,
        tuition_fee_international: 2800,
        tuition_fee_currency: "BDT",
        tuition_fee_period: "per_year",
        intake_months: [1, 7],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "cgpa", score: 3.5, minScore: 3.0 },
        process_time: 30,
        work_permit: "Limited work permit options",
        admission_requirements: [
          {
            type: "academic",
            name: "HSC",
            description: "Higher Secondary Certificate with strong grades.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.0",
            reading: "5.5",
            writing: "5.5",
            listening: "5.5",
            speaking: "5.5",
          },
        ],
      },
      {
        name: "PhD in Civil Engineering",
        concentration: "Geotechnical Engineering",
        university: dhaka._id,
        degree_type: "phd",
        category: engineering._id,
        description: "A research-focused program in civil engineering.",
        overview:
          "Advanced research in geotechnical engineering and soil mechanics.",
        duration_months: 60,
        duration_display: "5 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 90,
        application_fee: 50,
        tuition_fee_local: 100000,
        tuition_fee_international: 2000,
        tuition_fee_currency: "BDT",
        tuition_fee_period: "per_year",
        intake_months: [1, 7],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "cgpa", score: 3.5, minScore: 3.2 },
        process_time: 60,
        work_permit: "Limited work permit options",
        admission_requirements: [
          {
            type: "academic",
            name: "Master’s Degree",
            description: "A master’s degree in engineering or related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.0",
            reading: "5.5",
            writing: "5.5",
            listening: "5.5",
            speaking: "5.5",
          },
        ],
      },
      {
        name: "Diploma in Business Management",
        concentration: "",
        university: dhaka._id,
        degree_type: "diploma",
        category: business._id,
        description: "A program focusing on business management fundamentals.",
        overview: "Covers management principles, accounting, and marketing.",
        duration_months: 12,
        duration_display: "1 year",
        study_mode: "part-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 30,
        application_fee: 40,
        tuition_fee_local: 80000,
        tuition_fee_international: 1500,
        tuition_fee_currency: "BDT",
        tuition_fee_period: "total",
        intake_months: [1, 7],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "cgpa", score: 3.0, minScore: 2.8 },
        process_time: 30,
        work_permit: "Not applicable",
        admission_requirements: [
          {
            type: "academic",
            name: "HSC",
            description: "Higher Secondary Certificate or equivalent.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "5.5",
            reading: "5.0",
            writing: "5.0",
            listening: "5.0",
            speaking: "5.0",
          },
        ],
      }
    );
  }

  // BUET Programs
  if (buet && engineering && computerScience) {
    programsData.push(
      {
        name: "Master of Science in Electrical Engineering",
        concentration: "Power Systems",
        university: buet._id,
        degree_type: "master",
        category: engineering._id,
        description:
          "A graduate program focusing on electrical engineering and power systems.",
        overview:
          "Covers advanced topics in electrical power generation and distribution.",
        duration_months: 24,
        duration_display: "2 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 60,
        application_fee: 50,
        tuition_fee_local: 150000,
        tuition_fee_international: 2500,
        tuition_fee_currency: "BDT",
        tuition_fee_period: "per_year",
        intake_months: [1, 7],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "cgpa", score: 3.5, minScore: 3.2 },
        process_time: 45,
        work_permit: "Limited work permit options",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree in electrical engineering.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.0",
            reading: "5.5",
            writing: "5.5",
            listening: "5.5",
            speaking: "5.5",
          },
        ],
      },
      {
        name: "Bachelor of Science in Computer Science and Engineering",
        concentration: "",
        university: buet._id,
        degree_type: "bachelor",
        category: computerScience._id,
        description:
          "An undergraduate program in computer science and engineering.",
        overview: "Covers programming, algorithms, and computer systems.",
        duration_months: 48,
        duration_display: "4 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 140,
        application_fee: 50,
        tuition_fee_local: 180000,
        tuition_fee_international: 2800,
        tuition_fee_currency: "BDT",
        tuition_fee_period: "per_year",
        intake_months: [1, 7],
        is_featured: true,
        is_active: true,
        gpa_requirement: { type: "cgpa", score: 3.5, minScore: 3.0 },
        process_time: 30,
        work_permit: "Limited work permit options",
        admission_requirements: [
          {
            type: "academic",
            name: "HSC",
            description: "Higher Secondary Certificate with strong grades.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.0",
            reading: "5.5",
            writing: "5.5",
            listening: "5.5",
            speaking: "5.5",
          },
        ],
      },
      {
        name: "PhD in Mechanical Engineering",
        concentration: "Thermal Engineering",
        university: buet._id,
        degree_type: "phd",
        category: engineering._id,
        description: "A research-focused program in mechanical engineering.",
        overview:
          "Advanced research in thermal systems, energy, and fluid mechanics.",
        duration_months: 60,
        duration_display: "5 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 90,
        application_fee: 50,
        tuition_fee_local: 100000,
        tuition_fee_international: 2000,
        tuition_fee_currency: "BDT",
        tuition_fee_period: "per_year",
        intake_months: [1, 7],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "cgpa", score: 3.5, minScore: 3.2 },
        process_time: 60,
        work_permit: "Limited work permit options",
        admission_requirements: [
          {
            type: "academic",
            name: "Master’s Degree",
            description: "A master’s degree in engineering or related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.0",
            reading: "5.5",
            writing: "5.5",
            listening: "5.5",
            speaking: "5.5",
          },
        ],
      },
      {
        name: "Diploma in Computer Science",
        concentration: "",
        university: buet._id,
        degree_type: "diploma",
        category: computerScience._id,
        description: "A program focusing on computer science fundamentals.",
        overview: "Covers programming, databases, and networking.",
        duration_months: 12,
        duration_display: "1 year",
        study_mode: "part-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 30,
        application_fee: 40,
        tuition_fee_local: 80000,
        tuition_fee_international: 1500,
        tuition_fee_currency: "BDT",
        tuition_fee_period: "total",
        intake_months: [1, 7],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "cgpa", score: 3.0, minScore: 2.8 },
        process_time: 30,
        work_permit: "Not applicable",
        admission_requirements: [
          {
            type: "academic",
            name: "HSC",
            description: "Higher Secondary Certificate or equivalent.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "5.5",
            reading: "5.0",
            writing: "5.0",
            listening: "5.0",
            speaking: "5.0",
          },
        ],
      },
      {
        name: "Master of Science in Chemical Engineering",
        concentration: "",
        university: buet._id,
        degree_type: "master",
        category: engineering._id,
        description: "A graduate program in chemical engineering.",
        overview:
          "Covers chemical processes, materials, and industrial applications.",
        duration_months: 24,
        duration_display: "2 years",
        study_mode: "full-time",
        attendance_type: "on-campus",
        language_of_instruction: "English",
        total_credits: 60,
        application_fee: 50,
        tuition_fee_local: 150000,
        tuition_fee_international: 2500,
        tuition_fee_currency: "BDT",
        tuition_fee_period: "per_year",
        intake_months: [1, 7],
        is_featured: false,
        is_active: true,
        gpa_requirement: { type: "cgpa", score: 3.5, minScore: 3.2 },
        process_time: 45,
        work_permit: "Limited work permit options",
        admission_requirements: [
          {
            type: "academic",
            name: "Bachelor’s Degree",
            description: "A bachelor’s degree in engineering or related field.",
            mandatory: true,
          },
        ],
        language_requirements: [
          {
            test_type: "IELTS",
            overall_score: "6.0",
            reading: "5.5",
            writing: "5.5",
            listening: "5.5",
            speaking: "5.5",
          },
        ],
      }
    );
  }

  return programsData;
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
    await Program.deleteMany({});
    await FieldCategory.deleteMany({});
    await University.deleteMany({});
    await Country.deleteMany({});

    console.log("🌍 Creating countries...");
    // Create countries
    const createdCountries = await Country.insertMany(countriesData);
    console.log(`✅ Created ${createdCountries.length} countries`);

    console.log("📚 Creating field categories...");
    // Create field categories
    const createdFieldCategories = await FieldCategory.insertMany(
      fieldCategoriesData
    );
    console.log(`✅ Created ${createdFieldCategories.length} field categories`);

    console.log("🏫 Creating universities...");
    // Create universities
    const universitiesData = createUniversitiesData(createdCountries);
    const createdUniversities = await University.insertMany(universitiesData);
    console.log(`✅ Created ${createdUniversities.length} universities`);

    console.log("🎓 Creating programs...");
    // Create programs
    const programsData = createProgramsData(
      createdUniversities,
      createdFieldCategories
    );
    const createdPrograms = await Program.insertMany(
      programsData?.map((p) => ({
        ...p,
        slug: slugify(p.name, { trim: true }),
      }))
    );
    console.log(`✅ Created ${createdPrograms.length} programs`);

    console.log("🎉 Database seeding completed successfully!");

    // Display summary
    console.log("\n📊 Summary:");
    console.log(`Countries created: ${createdCountries.length}`);
    console.log(`Field Categories created: ${createdFieldCategories.length}`);
    console.log(`Universities created: ${createdUniversities.length}`);
    console.log(`Programs created: ${createdPrograms.length}`);

    // Display countries and their universities
    for (const country of createdCountries) {
      const universityCount = createdUniversities.filter(
        (uni) => uni.country.toString() === country._id.toString()
      ).length;
      console.log(`  ${country.name}: ${universityCount} universities`);
    }

    // Display universities and their programs
    for (const university of createdUniversities) {
      const programCount = createdPrograms.filter(
        (prog) => prog.university.toString() === university._id.toString()
      ).length;
      console.log(`  ${university.name}: ${programCount} programs`);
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

export {
  seedDatabase,
  countriesData,
  createUniversitiesData,
  createProgramsData,
};
