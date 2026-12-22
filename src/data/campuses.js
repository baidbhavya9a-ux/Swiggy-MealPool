// Demo campuses — fictional pilot configurations, NOT confirmed participating campuses.
export const CAMPUSES = [
  {
    id: 'cu',
    name: 'Chandigarh University',
    shortName: 'CU Gharuan',
    city: 'Mohali, Punjab',
    deliveryZones: ['North Hostel Cluster (NC1–NC4)', 'Academic Block B Gate', 'South Residence Block'],
    defaultWindowId: 'lunch',
    activeStudentsNote: 'Illustrative pilot configuration (demo data)',
    mealWindows: [
      {
        id: 'lunch',
        label: 'Lunch',
        orderCutoff: '12:15 PM',
        serviceWindow: '12:45 PM – 1:45 PM',
        cutoffHint: 'Batches lock 30 mins before kitchen prep'
      },
      {
        id: 'evening',
        label: 'Evening snacks',
        orderCutoff: '4:30 PM',
        serviceWindow: '5:00 PM – 6:00 PM',
        cutoffHint: 'Ideal between labs and hostel study hours'
      },
      {
        id: 'dinner',
        label: 'Dinner',
        orderCutoff: '7:45 PM',
        serviceWindow: '8:15 PM – 9:30 PM',
        cutoffHint: 'Consolidated hostel-gate drop windows'
      }
    ]
  },
  {
    id: 'pu',
    name: 'Panjab University',
    shortName: 'PU Sector 14',
    city: 'Chandigarh',
    deliveryZones: ['Boys Hostel 1–4 Loop', 'Girls Hostel Gate 2', 'Student Centre Plaza'],
    defaultWindowId: 'lunch',
    activeStudentsNote: 'Illustrative pilot configuration (demo data)',
    mealWindows: [
      {
        id: 'lunch',
        label: 'Lunch',
        orderCutoff: '12:30 PM',
        serviceWindow: '1:00 PM – 2:00 PM',
        cutoffHint: 'Aligned with Sector 14 department recess'
      },
      {
        id: 'evening',
        label: 'Evening snacks',
        orderCutoff: '4:45 PM',
        serviceWindow: '5:15 PM – 6:15 PM',
        cutoffHint: 'Library & Student Centre demand loop'
      },
      {
        id: 'dinner',
        label: 'Dinner',
        orderCutoff: '8:00 PM',
        serviceWindow: '8:30 PM – 9:45 PM',
        cutoffHint: 'Evening hostel-gate batch consolidation'
      }
    ]
  },
  {
    id: 'lpu',
    name: 'Lovely Professional University',
    shortName: 'LPU Phagwara',
    city: 'Phagwara, Punjab',
    deliveryZones: ['BH-1 to BH-4 Hub', 'GH-1 to GH-3 Zone', 'Uni-Mall Pickup Point'],
    defaultWindowId: 'lunch',
    activeStudentsNote: 'Illustrative pilot configuration (demo data)',
    mealWindows: [
      {
        id: 'lunch',
        label: 'Lunch',
        orderCutoff: '12:00 PM',
        serviceWindow: '12:30 PM – 1:40 PM',
        cutoffHint: 'Earlier cutoff for high-volume residential blocks'
      },
      {
        id: 'evening',
        label: 'Evening snacks',
        orderCutoff: '4:15 PM',
        serviceWindow: '4:45 PM – 5:45 PM',
        cutoffHint: 'Quick turnaround tea & wrap loops'
      },
      {
        id: 'dinner',
        label: 'Dinner',
        orderCutoff: '7:30 PM',
        serviceWindow: '8:00 PM – 9:15 PM',
        cutoffHint: 'Batch dispatch across BH/GH hostel corridors'
      }
    ]
  },
  {
    id: 'ucal',
    name: 'University of Calcutta',
    shortName: 'CU College Street',
    city: 'Kolkata, West Bengal',
    deliveryZones: ['College Street Main Gate', 'Rajabazar Science Block', 'Ballygunge Hostel Stop'],
    defaultWindowId: 'lunch',
    activeStudentsNote: 'Illustrative pilot configuration (demo data)',
    mealWindows: [
      {
        id: 'lunch',
        label: 'Lunch',
        orderCutoff: '12:45 PM',
        serviceWindow: '1:15 PM – 2:15 PM',
        cutoffHint: 'Configured for afternoon lecture intervals'
      },
      {
        id: 'evening',
        label: 'Evening snacks',
        orderCutoff: '5:00 PM',
        serviceWindow: '5:30 PM – 6:30 PM',
        cutoffHint: 'Post-class snack consolidation'
      },
      {
        id: 'dinner',
        label: 'Dinner',
        orderCutoff: '8:15 PM',
        serviceWindow: '8:45 PM – 9:45 PM',
        cutoffHint: 'Late hostel delivery zone batch'
      }
    ]
  }
];

export function getCampusById(campusId) {
  return CAMPUSES.find((c) => c.id === campusId) || CAMPUSES[0];
}

export function getWindowForCampus(campusId, windowId) {
  const campus = getCampusById(campusId);
  return campus.mealWindows.find((w) => w.id === windowId) || campus.mealWindows[0];
}

