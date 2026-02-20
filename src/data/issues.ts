export interface CivicIssue {
  id: string;
  title: string;
  description: string;
  category: string;
  status: "pending" | "in-progress" | "resolved";
  imageUrl?: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  reportedBy: string;
  createdAt: string;
  updatedAt: string;
}

export const CATEGORIES = [
  "Roads & Potholes",
  "Street Lights",
  "Water Supply",
  "Garbage & Sanitation",
  "Public Safety",
  "Parks & Recreation",
  "Drainage & Flooding",
  "Noise Complaint",
  "Other",
] as const;

export const MOCK_ISSUES: CivicIssue[] = [
  {
    id: "1",
    title: "Large pothole on Main Street",
    description: "A dangerous pothole has formed near the intersection of Main St and Oak Ave. Multiple vehicles have been damaged.",
    category: "Roads & Potholes",
    status: "pending",
    location: { lat: 28.6139, lng: 77.209, address: "Main Street, New Delhi" },
    reportedBy: "citizen@example.com",
    createdAt: "2025-02-18T10:30:00Z",
    updatedAt: "2025-02-18T10:30:00Z",
  },
  {
    id: "2",
    title: "Broken street light in Sector 5",
    description: "Street light has been non-functional for over a week. The area is very dark at night, causing safety concerns.",
    category: "Street Lights",
    status: "in-progress",
    location: { lat: 28.6200, lng: 77.215, address: "Sector 5, New Delhi" },
    reportedBy: "user2@example.com",
    createdAt: "2025-02-15T14:00:00Z",
    updatedAt: "2025-02-17T09:00:00Z",
  },
  {
    id: "3",
    title: "Garbage not collected for 3 days",
    description: "The municipal garbage collection has missed our area for three consecutive days. Waste is piling up.",
    category: "Garbage & Sanitation",
    status: "resolved",
    location: { lat: 28.6080, lng: 77.200, address: "Green Park, New Delhi" },
    reportedBy: "user3@example.com",
    createdAt: "2025-02-10T08:00:00Z",
    updatedAt: "2025-02-14T16:30:00Z",
  },
  {
    id: "4",
    title: "Water pipe burst on Ring Road",
    description: "A major water pipe has burst, flooding the nearby area and causing water supply disruption to several buildings.",
    category: "Water Supply",
    status: "pending",
    location: { lat: 28.6250, lng: 77.220, address: "Ring Road, New Delhi" },
    reportedBy: "user4@example.com",
    createdAt: "2025-02-19T06:00:00Z",
    updatedAt: "2025-02-19T06:00:00Z",
  },
  {
    id: "5",
    title: "Fallen tree blocking park entrance",
    description: "A large tree has fallen due to recent storm, blocking the main entrance of Central Park.",
    category: "Parks & Recreation",
    status: "in-progress",
    location: { lat: 28.6100, lng: 77.205, address: "Central Park, New Delhi" },
    reportedBy: "user5@example.com",
    createdAt: "2025-02-16T12:00:00Z",
    updatedAt: "2025-02-18T08:00:00Z",
  },
  {
    id: "6",
    title: "Drainage overflow in residential area",
    description: "Drainage system is overflowing, causing sewage to flood the residential streets after rain.",
    category: "Drainage & Flooding",
    status: "pending",
    location: { lat: 28.6180, lng: 77.212, address: "Residential Block C, New Delhi" },
    reportedBy: "user6@example.com",
    createdAt: "2025-02-19T09:00:00Z",
    updatedAt: "2025-02-19T09:00:00Z",
  },
];
