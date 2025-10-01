"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const config_1 = __importDefault(require("../app/config"));
const country_model_1 = require("../app/module/Country/country.model");
const university_model_1 = __importDefault(require("../app/module/university/university.model"));
const fieldCategory_model_1 = require("../app/module/fieldCategory/fieldCategory.model");
const slugify_1 = __importDefault(require("slugify"));
const program_mode_1 = require("../app/module/program/program.mode");
const scholarship_model_1 = require("../app/module/scholership/scholarship.model");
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
        description: "Programs related to computer science, software engineering, and information technology.",
        parent: null,
        is_active: true,
    },
    {
        name: "Business & Management",
        slug: "business-management",
        description: "Programs covering business administration, management, and economics.",
        parent: null,
        is_active: true,
    },
    {
        name: "Engineering",
        slug: "engineering",
        description: "Programs in various engineering disciplines such as mechanical, electrical, and civil.",
        parent: null,
        is_active: true,
    },
    {
        name: "Medicine & Health",
        slug: "medicine-health",
        description: "Programs related to medical sciences, healthcare, and public health.",
        parent: null,
        is_active: true,
    },
];
// Function to create universities data based on countries
const createUniversitiesData = (countries) => {
    const universitiesData = [];
    const usa = countries.find((c) => c.code === "US");
    const uk = countries.find((c) => c.code === "GB");
    const canada = countries.find((c) => c.code === "CA");
    const australia = countries.find((c) => c.code === "AU");
    const bangladesh = countries.find((c) => c.code === "BD");
    if (usa) {
        universitiesData.push({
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
            description: "Harvard University is a private Ivy League research university in Cambridge, Massachusetts.",
            facilities: "Libraries, Research Centers, Medical School, Business School, Law School",
            is_featured: true,
            is_active: true,
        }, {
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
            description: "Stanford University is a private research university in Stanford, California.",
            facilities: "Engineering School, Medical School, Business School, Research Labs",
            is_featured: true,
            is_active: true,
        }, {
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
            description: "MIT is a private research university in Cambridge, Massachusetts.",
            facilities: "Engineering Labs, Computer Science Department, Research Centers",
            is_featured: true,
            is_active: true,
        });
    }
    if (uk) {
        universitiesData.push({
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
            description: "The University of Oxford is a collegiate research university in Oxford, England.",
            facilities: "Bodleian Library, Museums, Research Departments, Colleges",
            is_featured: true,
            is_active: true,
        }, {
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
            description: "The University of Cambridge is a collegiate research university in Cambridge, England.",
            facilities: "Libraries, Research Labs, Colleges, Museums",
            is_featured: true,
            is_active: true,
        });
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
            description: "The University of Toronto is a public research university in Toronto, Ontario, Canada.",
            facilities: "Multiple Campuses, Research Centers, Medical School, Engineering Faculty",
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
            description: "The University of Melbourne is a public research university located in Melbourne, Australia.",
            facilities: "Research Institutes, Libraries, Medical School, Engineering Faculty",
            is_featured: true,
            is_active: true,
        });
    }
    if (bangladesh) {
        universitiesData.push({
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
            description: "The University of Dhaka is the oldest university in Bangladesh and one of the most prestigious.",
            facilities: "Central Library, Research Centers, Medical Faculty, Engineering Faculty",
            is_featured: true,
            is_active: true,
        }, {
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
            description: "BUET is the premier engineering university in Bangladesh.",
            facilities: "Engineering Labs, Research Centers, Computer Labs, Workshop",
            is_featured: true,
            is_active: true,
        });
    }
    return universitiesData;
};
// Function to create programs data based on universities and field categories
const createProgramsData = (universities, categories) => {
    const programsData = [];
    // Find universities
    const harvard = universities.find((u) => u.slug === "harvard-university");
    const stanford = universities.find((u) => u.slug === "stanford-university");
    const mit = universities.find((u) => u.slug === "mit");
    const oxford = universities.find((u) => u.slug === "university-of-oxford");
    const cambridge = universities.find((u) => u.slug === "university-of-cambridge");
    const toronto = universities.find((u) => u.slug === "university-of-toronto");
    const melbourne = universities.find((u) => u.slug === "university-of-melbourne");
    const dhaka = universities.find((u) => u.slug === "university-of-dhaka");
    const buet = universities.find((u) => u.slug === "buet");
    // Find categories
    const computerScience = categories.find((c) => c.slug === "computer-science-it");
    const business = categories.find((c) => c.slug === "business-management");
    const engineering = categories.find((c) => c.slug === "engineering");
    const medicine = categories.find((c) => c.slug === "medicine-health");
    const defaultLanguageRequirements = [
        {
            test_type: "IELTS",
            overall_score: "",
            reading: "",
            writing: "",
            listening: "",
            speaking: "",
        },
        {
            test_type: "TOEFL",
            overall_score: "",
            reading: "",
            writing: "",
            listening: "",
            speaking: "",
        },
        {
            test_type: "PTE",
            overall_score: "",
            reading: "",
            writing: "",
            listening: "",
            speaking: "",
        },
        {
            test_type: "DUOLINGO",
            overall_score: "",
            reading: "",
            writing: "",
            listening: "",
            speaking: "",
        },
    ];
    // Harvard Programs
    if (harvard && computerScience && business && medicine && engineering) {
        programsData.push({
            name: "Master of Science in Computer Science",
            concentration: "Artificial Intelligence",
            university: harvard._id,
            degree_type: "master",
            category: computerScience._id,
            description: "A comprehensive program focusing on advanced computer science topics with a specialization in AI.",
            overview: "This program offers in-depth study of machine learning, data science, and AI applications.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "IELTS"),
            ],
            faqs: [
                {
                    question: "What are the prerequisites for this program?",
                    answer: "Applicants need a bachelor’s degree in computer science or a related field, with strong programming skills and knowledge of algorithms.",
                },
                {
                    question: "Is financial aid available?",
                    answer: "Yes, financial aid and scholarships are available based on merit and need. Check the university’s financial aid office for details.",
                },
            ],
        }, {
            name: "Master of Business Administration",
            concentration: "Strategic Management",
            university: harvard._id,
            degree_type: "master",
            category: business._id,
            description: "An MBA program designed to develop leadership and strategic management skills.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "TOEFL"),
            ],
            faqs: [
                {
                    question: "What kind of work experience is required?",
                    answer: "Applicants should have at least 2 years of professional work experience, preferably in a leadership or managerial role.",
                },
                {
                    question: "Can I apply as an international student?",
                    answer: "Yes, international students are welcome. You’ll need to meet the TOEFL or IELTS requirements and provide a visa for study in the US.",
                },
            ],
        }, {
            name: "Bachelor of Arts in Economics",
            concentration: "",
            university: harvard._id,
            degree_type: "bachelor",
            category: business._id,
            description: "An undergraduate program exploring economic theory and applications.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "IELTS"),
            ],
            faqs: [
                {
                    question: "What career paths are available after this program?",
                    answer: "Graduates can pursue careers in finance, consulting, policy analysis, or further studies in economics or related fields.",
                },
                {
                    question: "Are there internship opportunities?",
                    answer: "Yes, Harvard provides access to internship programs through its career services office.",
                },
            ],
        }, {
            name: "Doctor of Medicine (MD)",
            concentration: "",
            university: harvard._id,
            degree_type: "phd",
            category: medicine._id,
            description: "A professional doctorate program for aspiring medical practitioners.",
            overview: "Advanced training in clinical practice and medical research.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "TOEFL"),
            ],
            faqs: [
                {
                    question: "What are the admission requirements for the MD program?",
                    answer: "Applicants need a bachelor’s degree, strong MCAT scores, and relevant clinical or research experience.",
                },
                {
                    question: "Is residency placement guaranteed?",
                    answer: "While not guaranteed, Harvard Medical School has a strong track record of placing graduates in top residency programs.",
                },
            ],
        }, {
            name: "Certificate in Data Science",
            concentration: "",
            university: harvard._id,
            degree_type: "certificate",
            category: computerScience._id,
            description: "A short-term program focusing on data science fundamentals.",
            overview: "Covers data analysis, visualization, and machine learning basics.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "IELTS"),
            ],
            faqs: [
                {
                    question: "Is this program suitable for beginners?",
                    answer: "Yes, the program is designed for beginners with basic knowledge of statistics and programming.",
                },
                {
                    question: "Can I take this program while working full-time?",
                    answer: "Yes, the online and part-time format is ideal for working professionals.",
                },
            ],
        });
    }
    // Stanford Programs
    if (stanford && computerScience && engineering && business) {
        programsData.push({
            name: "Bachelor of Science in Computer Science",
            concentration: "Software Engineering",
            university: stanford._id,
            degree_type: "bachelor",
            category: computerScience._id,
            description: "A comprehensive undergraduate program in computer science with a focus on software engineering.",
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
                    description: "High school diploma with strong math and science grades.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "IELTS"),
            ],
            faqs: [
                {
                    question: "What programming languages are taught?",
                    answer: "The program covers languages like Python, Java, and C++.",
                },
                {
                    question: "Are there opportunities for industry projects?",
                    answer: "Yes, Stanford partners with tech companies for internships and projects.",
                },
            ],
        }, {
            name: "Master of Science in Electrical Engineering",
            concentration: "Signal Processing",
            university: stanford._id,
            degree_type: "master",
            category: engineering._id,
            description: "A graduate program focusing on electrical engineering and signal processing.",
            overview: "Covers advanced signal processing techniques and applications.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "TOEFL"),
            ],
            faqs: [
                {
                    question: "What research opportunities are available?",
                    answer: "Students can participate in cutting-edge research in signal processing and related fields.",
                },
                {
                    question: "Is this program suitable for international students?",
                    answer: "Yes, international students are welcome, provided they meet the TOEFL or IELTS requirements.",
                },
            ],
        }, {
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "TOEFL"),
            ],
            faqs: [
                {
                    question: "Can I work while pursuing this MBA?",
                    answer: "Yes, the part-time and hybrid format is designed for working professionals.",
                },
                {
                    question: "What networking opportunities are available?",
                    answer: "The program offers access to Stanford’s extensive alumni network and industry connections.",
                },
            ],
        }, {
            name: "PhD in Computer Science",
            concentration: "Data Science",
            university: stanford._id,
            degree_type: "phd",
            category: computerScience._id,
            description: "A research-intensive program in computer science focusing on data science.",
            overview: "Advanced research in data analysis, machine learning, and big data.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "IELTS"),
            ],
            faqs: [
                {
                    question: "What are the research focus areas?",
                    answer: "The program focuses on data science, including machine learning, big data, and statistical analysis.",
                },
                {
                    question: "Are funding opportunities available?",
                    answer: "Yes, PhD students may receive funding through fellowships, teaching, or research assistantships.",
                },
            ],
        }, {
            name: "Diploma in Cybersecurity",
            concentration: "",
            university: stanford._id,
            degree_type: "diploma",
            category: computerScience._id,
            description: "A program focusing on cybersecurity principles and practices.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "IELTS"),
            ],
            faqs: [
                {
                    question: "Is prior cybersecurity experience required?",
                    answer: "No, but familiarity with networking and programming is recommended.",
                },
                {
                    question: "Is this program recognized by employers?",
                    answer: "Yes, Stanford’s credentials are highly regarded in the cybersecurity industry.",
                },
            ],
        });
    }
    // MIT Programs
    if (mit && engineering && computerScience && medicine) {
        programsData.push({
            name: "Master of Science in Mechanical Engineering",
            concentration: "Robotics",
            university: mit._id,
            degree_type: "master",
            category: engineering._id,
            description: "Advanced study in mechanical engineering with a focus on robotics.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "TOEFL"),
            ],
            faqs: [
                {
                    question: "What kind of projects will I work on?",
                    answer: "Students work on robotics projects, including autonomous systems and robotic control.",
                },
                {
                    question: "Are there collaboration opportunities with industry?",
                    answer: "Yes, MIT has partnerships with leading tech companies for research and internships.",
                },
            ],
        }, {
            name: "Bachelor of Science in Bioengineering",
            concentration: "",
            university: mit._id,
            degree_type: "bachelor",
            category: medicine._id,
            description: "An undergraduate program combining biology and engineering principles.",
            overview: "Focuses on biomedical devices, tissue engineering, and bioinformatics.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "IELTS"),
            ],
            faqs: [
                {
                    question: "What career options are available after graduation?",
                    answer: "Graduates can work in biomedical engineering, pharmaceuticals, or pursue medical school.",
                },
                {
                    question: "Are there research opportunities for undergraduates?",
                    answer: "Yes, MIT encourages undergraduates to participate in cutting-edge bioengineering research.",
                },
            ],
        }, {
            name: "PhD in Artificial Intelligence",
            concentration: "",
            university: mit._id,
            degree_type: "phd",
            category: computerScience._id,
            description: "A research-focused program in artificial intelligence and machine learning.",
            overview: "Advanced research in AI algorithms, neural networks, and applications.",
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
                    test_type: "IELTS",
                    overall_score: "7.0",
                    reading: "6.5",
                    writing: "6.5",
                    listening: "6.5",
                    speaking: "6.5",
                },
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "IELTS"),
            ],
            faqs: [
                {
                    question: "What are the main research areas in this program?",
                    answer: "The program focuses on AI, machine learning, neural networks, and computer vision.",
                },
                {
                    question: "Is funding available for PhD students?",
                    answer: "Yes, funding is available through fellowships, research assistantships, and teaching positions.",
                },
            ],
        });
    }
    // Oxford Programs
    if (oxford && computerScience && business) {
        programsData.push({
            name: "MSc in Computer Science",
            concentration: "Machine Learning",
            university: oxford._id,
            degree_type: "master",
            category: computerScience._id,
            description: "A graduate program focusing on advanced computer science with an emphasis on machine learning.",
            overview: "Covers machine learning algorithms, data analysis, and computational theory.",
            duration_months: 12,
            duration_display: "1 year",
            study_mode: "full-time",
            attendance_type: "on-campus",
            language_of_instruction: "English",
            total_credits: 60,
            application_fee: 75,
            tuition_fee_local: 25000,
            tuition_fee_international: 35000,
            tuition_fee_currency: "GBP",
            tuition_fee_period: "per_year",
            intake_months: [10],
            is_featured: true,
            is_active: true,
            gpa_requirement: { type: "gpa", score: 3.7, minScore: 3.5 },
            process_time: 60,
            work_permit: "Graduate visa available for up to 2 years",
            admission_requirements: [
                {
                    type: "academic",
                    name: "Bachelor’s Degree",
                    description: "A first-class or upper second-class honours degree in a related field.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "IELTS"),
            ],
            faqs: [
                {
                    question: "What is the structure of the MSc program?",
                    answer: "The program includes taught courses, practical assignments, and a research dissertation.",
                },
                {
                    question: "Are scholarships available for international students?",
                    answer: "Yes, Oxford offers various scholarships, including the Clarendon Fund and college-specific awards.",
                },
            ],
        });
    }
    // Cambridge Programs
    if (cambridge && engineering && medicine) {
        programsData.push({
            name: "MEng in Chemical Engineering",
            concentration: "",
            university: cambridge._id,
            degree_type: "master",
            category: engineering._id,
            description: "A master’s program in chemical engineering with a focus on advanced processes.",
            overview: "Covers chemical process design, thermodynamics, and sustainable engineering.",
            duration_months: 48,
            duration_display: "4 years",
            study_mode: "full-time",
            attendance_type: "on-campus",
            language_of_instruction: "English",
            total_credits: 120,
            application_fee: 70,
            tuition_fee_local: 9000,
            tuition_fee_international: 33000,
            tuition_fee_currency: "GBP",
            tuition_fee_period: "per_year",
            intake_months: [10],
            is_featured: true,
            is_active: true,
            gpa_requirement: { type: "gpa", score: 3.8, minScore: 3.6 },
            process_time: 60,
            work_permit: "Graduate visa available for up to 2 years",
            admission_requirements: [
                {
                    type: "academic",
                    name: "High School Diploma",
                    description: "A-levels or equivalent with strong grades in sciences.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "IELTS"),
            ],
            faqs: [
                {
                    question: "What are the entry requirements for this program?",
                    answer: "Applicants need A-levels or equivalent with high grades in mathematics, physics, and chemistry.",
                },
                {
                    question: "Are there practical components in this program?",
                    answer: "Yes, the program includes laboratory work and industry-relevant projects.",
                },
            ],
        });
    }
    // Toronto Programs
    if (toronto && computerScience && business) {
        programsData.push({
            name: "Master of Management Analytics",
            concentration: "",
            university: toronto._id,
            degree_type: "master",
            category: business._id,
            description: "A graduate program combining management with data analytics skills.",
            overview: "Focuses on data-driven decision-making, business analytics, and leadership.",
            duration_months: 12,
            duration_display: "1 year",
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
            is_featured: true,
            is_active: true,
            gpa_requirement: { type: "gpa", score: 3.5, minScore: 3.2 },
            process_time: 60,
            work_permit: "Post-Graduation Work Permit (PGWP) available",
            admission_requirements: [
                {
                    type: "academic",
                    name: "Bachelor’s Degree",
                    description: "A bachelor’s degree with a strong academic record.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "IELTS"),
            ],
            faqs: [
                {
                    question: "What skills will I gain from this program?",
                    answer: "You’ll gain skills in data analytics, business strategy, and leadership.",
                },
                {
                    question: "Is work experience required?",
                    answer: "Prior work experience is preferred but not mandatory for this program.",
                },
            ],
        });
    }
    // Melbourne Programs
    if (melbourne && medicine && engineering) {
        programsData.push({
            name: "Doctor of Medicine",
            concentration: "",
            university: melbourne._id,
            degree_type: "phd",
            category: medicine._id,
            description: "A professional doctorate program for medical practitioners.",
            overview: "Provides advanced clinical training and research opportunities.",
            duration_months: 48,
            duration_display: "4 years",
            study_mode: "full-time",
            attendance_type: "on-campus",
            language_of_instruction: "English",
            total_credits: 120,
            application_fee: 100,
            tuition_fee_local: 45000,
            tuition_fee_international: 80000,
            tuition_fee_currency: "AUD",
            tuition_fee_period: "per_year",
            intake_months: [2],
            is_featured: true,
            is_active: true,
            gpa_requirement: { type: "gpa", score: 3.8, minScore: 3.5 },
            process_time: 90,
            work_permit: "Post-Study Work Visa available",
            admission_requirements: [
                {
                    type: "academic",
                    name: "Bachelor’s Degree",
                    description: "A bachelor’s degree in a related field and GAMSAT scores.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "IELTS"),
            ],
            faqs: [
                {
                    question: "What is the GAMSAT requirement?",
                    answer: "Applicants need a competitive GAMSAT score, typically above 50 in each section.",
                },
                {
                    question: "Are there clinical placements?",
                    answer: "Yes, the program includes extensive clinical placements in leading hospitals.",
                },
            ],
        });
    }
    // Dhaka Programs
    if (dhaka && business && medicine) {
        programsData.push({
            name: "Bachelor of Business Administration",
            concentration: "",
            university: dhaka._id,
            degree_type: "bachelor",
            category: business._id,
            description: "An undergraduate program in business administration.",
            overview: "Covers management, marketing, finance, and organizational behavior.",
            duration_months: 48,
            duration_display: "4 years",
            study_mode: "full-time",
            attendance_type: "on-campus",
            language_of_instruction: "English",
            total_credits: 120,
            application_fee: 20,
            tuition_fee_local: 5000,
            tuition_fee_international: 8000,
            tuition_fee_currency: "USD",
            tuition_fee_period: "per_year",
            intake_months: [7],
            is_featured: true,
            is_active: true,
            gpa_requirement: { type: "gpa", score: 3.0, minScore: 2.8 },
            process_time: 30,
            work_permit: "Not applicable",
            admission_requirements: [
                {
                    type: "academic",
                    name: "High School Diploma",
                    description: "HSC or equivalent with good grades.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "IELTS"),
            ],
            faqs: [
                {
                    question: "What is the medium of instruction?",
                    answer: "The program is taught in English, with some courses offering Bengali options.",
                },
                {
                    question: "Are there job placement services?",
                    answer: "Yes, the university offers career counseling and job placement support.",
                },
            ],
        });
    }
    // BUET Programs
    if (buet && engineering) {
        programsData.push({
            name: "BSc in Civil Engineering",
            concentration: "",
            university: buet._id,
            degree_type: "bachelor",
            category: engineering._id,
            description: "An undergraduate program in civil engineering.",
            overview: "Covers structural engineering, geotechnical engineering, and construction management.",
            duration_months: 48,
            duration_display: "4 years",
            study_mode: "full-time",
            attendance_type: "on-campus",
            language_of_instruction: "English",
            total_credits: 120,
            application_fee: 15,
            tuition_fee_local: 4000,
            tuition_fee_international: 6000,
            tuition_fee_currency: "USD",
            tuition_fee_period: "per_year",
            intake_months: [7],
            is_featured: true,
            is_active: true,
            gpa_requirement: { type: "gpa", score: 3.5, minScore: 3.2 },
            process_time: 30,
            work_permit: "Not applicable",
            admission_requirements: [
                {
                    type: "academic",
                    name: "High School Diploma",
                    description: "HSC or equivalent with strong grades in math and physics.",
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
                ...defaultLanguageRequirements.filter((req) => req.test_type !== "IELTS"),
            ],
            faqs: [
                {
                    question: "What facilities are available for engineering students?",
                    answer: "BUET offers state-of-the-art labs, workshops, and research facilities.",
                },
                {
                    question: "Is there an entrance exam?",
                    answer: "Yes, applicants must pass BUET’s competitive entrance examination.",
                },
            ],
        });
    }
    return programsData.map((program) => (Object.assign(Object.assign({}, program), { slug: (0, slugify_1.default)(`${program.name}-${program.university.toString()}`, {
            lower: true,
        }) })));
};
// Function to create scholarships data based on universities and programs
const createScholarshipsData = (universities, programs) => {
    const scholarshipsData = [];
    const harvard = universities.find((u) => u.slug === "harvard-university");
    const stanford = universities.find((u) => u.slug === "stanford-university");
    const mit = universities.find((u) => u.slug === "mit");
    const oxford = universities.find((u) => u.slug === "university-of-oxford");
    const harvardCS = programs.find((p) => p.name === "Master of Science in Computer Science" &&
        p.university.toString() === harvard._id.toString());
    const harvardMBA = programs.find((p) => p.name === "Master of Business Administration" &&
        p.university.toString() === harvard._id.toString());
    const stanfordCS = programs.find((p) => p.name === "Bachelor of Science in Computer Science" &&
        p.university.toString() === stanford._id.toString());
    const mitME = programs.find((p) => p.name === "Master of Science in Mechanical Engineering" &&
        p.university.toString() === mit._id.toString());
    const oxfordCS = programs.find((p) => p.name === "MSc in Computer Science" &&
        p.university.toString() === oxford._id.toString());
    if (harvard && harvardCS) {
        scholarshipsData.push({
            title: "Harvard CS Excellence Scholarship",
            university: harvard._id,
            programs: [harvardCS._id],
            description: "A merit-based scholarship for outstanding students in the Master of Science in Computer Science program.",
            amount: "20000",
            eligibility: "",
            type: "need-based",
            deadline: new Date("2025-12-01"),
        });
    }
    if (harvard && harvardMBA) {
        scholarshipsData.push({
            title: "Harvard MBA Leadership Scholarship",
            university: harvard._id,
            programs: [harvardMBA._id],
            description: "A scholarship for MBA students demonstrating exceptional leadership potential.",
            amount: "30000",
            eligibility: "",
            type: "athletic",
            deadline: new Date("2025-11-15"),
        });
    }
    if (stanford && stanfordCS) {
        scholarshipsData.push({
            title: "Stanford CS Undergraduate Scholarship",
            university: stanford._id,
            programs: [stanfordCS._id],
            description: "A need-based scholarship for undergraduate computer science students.",
            amount: "15000",
            eligibility: "",
            type: "academic",
            deadline: new Date("2025-12-15"),
        });
    }
    if (mit && mitME) {
        scholarshipsData.push({
            title: "MIT Robotics Innovation Scholarship",
            university: mit._id,
            programs: [mitME._id],
            description: "A scholarship for students in the Master of Science in Mechanical Engineering program focusing on robotics.",
            amount: "25000",
            type: "merit-based",
            eligibility: "",
            deadline: new Date("2025-12-01"),
        });
    }
    if (oxford && oxfordCS) {
        scholarshipsData.push({
            title: "Oxford Clarendon Scholarship",
            university: oxford._id,
            programs: [oxfordCS._id],
            description: "A prestigious scholarship for graduate students in the MSc in Computer Science program.",
            amount: "20000",
            eligibility: "",
            deadline: new Date("2025-01-10"),
            type: "need-based",
        });
    }
    return scholarshipsData.map((scholarship) => (Object.assign(Object.assign({}, scholarship), { slug: (0, slugify_1.default)(`${scholarship.title}`, {
            lower: true,
        }) })));
};
// Main seeding function
const seedDatabase = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield mongoose_1.default.connect(config_1.default.database_url);
        console.log("Connected to MongoDB");
        // Clear existing data
        yield country_model_1.Country.deleteMany({});
        yield university_model_1.default.deleteMany({});
        yield fieldCategory_model_1.FieldCategory.deleteMany({});
        yield program_mode_1.Program.deleteMany({});
        yield scholarship_model_1.Scholarship.deleteMany({});
        // Seed Countries
        const countries = yield country_model_1.Country.insertMany(countriesData);
        console.log("Countries seeded");
        // Seed Field Categories
        const fieldCategories = yield fieldCategory_model_1.FieldCategory.insertMany(fieldCategoriesData);
        console.log("Field Categories seeded");
        // Seed Universities
        const universitiesData = createUniversitiesData(countries);
        const universities = yield university_model_1.default.insertMany(universitiesData);
        console.log("Universities seeded");
        // Seed Programs
        const programsData = createProgramsData(universities, fieldCategories);
        const programs = yield program_mode_1.Program.insertMany(programsData);
        console.log("Programs seeded");
        // Seed Scholarships
        const scholarshipsData = createScholarshipsData(universities, programs);
        yield scholarship_model_1.Scholarship.insertMany(scholarshipsData);
        console.log("Scholarships seeded");
        console.log("Database seeding completed successfully");
    }
    catch (error) {
        console.error("Error seeding database:", error);
    }
    finally {
        yield mongoose_1.default.connection.close();
        console.log("MongoDB connection closed");
    }
});
seedDatabase();
