window.STUDY_ITEMS = {
 "study": "sas_v6 S12a",
 "version": "ac4ffaa3656b",
 "dev": false,
 "forms": [
  "logic",
  "fixed wording",
  "language model"
 ],
 "A": [
  {
   "id": "A01",
   "index": 0,
   "forms": {
    "logic": "attack :- obs(DstJitter,mild,high).",
    "fixed wording": "Raise an attack alarm for a flagged record when the jitter \"DstJitter\" is slightly high.",
    "language model": "An attack alarm is raised for a flagged record when the field \"DstJitter\" shows a slightly high jitter."
   },
   "record": {
    "statements": [
     [
      "SrcPkts",
      "extreme",
      "high"
     ],
     [
      "TotPkts",
      "elevated",
      "high"
     ],
     [
      "DstRate",
      "moderate",
      "low"
     ],
     [
      "DstJitter",
      "mild",
      "high"
     ],
     [
      "TotAppByte",
      "elevated",
      "high"
     ]
    ],
    "violated": [
     "g1",
     "g2",
     "g3"
    ],
    "n_fields": 17
   }
  },
  {
   "id": "A20",
   "index": 1,
   "forms": {
    "logic": "attack :- obs(DstRate,moderate,high), violated(g9).",
    "fixed wording": "Raise an attack alarm for a flagged record when the rate \"DstRate\" is moderately high and some field of requirement group g9 (\"TcpRtt\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the \"DstRate\" field deviates strongly in a high direction and some field of requirement group g9 deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "DstRate",
      "elevated",
      "high"
     ],
     [
      "SrcJitter",
      "moderate",
      "high"
     ],
     [
      "TcpRtt",
      "extreme",
      "high"
     ],
     [
      "TotAppByte",
      "elevated",
      "high"
     ],
     [
      "sMeanPktSz",
      "extreme",
      "high"
     ]
    ],
    "violated": [
     "g1",
     "g2",
     "g3",
     "g6",
     "g7",
     "g8",
     "g9"
    ],
    "n_fields": 19
   }
  },
  {
   "id": "A09",
   "index": 2,
   "forms": {
    "logic": "attack :- obs(SrcLoad,mild,high), violated(g4).",
    "fixed wording": "Raise an attack alarm for a flagged record when the load \"SrcLoad\" is slightly high and some field of requirement group g4 (\"pLoss\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the \"SrcLoad\" field is slightly high and some field of requirement group g4 deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "TotPkts",
      "mild",
      "low"
     ],
     [
      "DstBytes",
      "extreme",
      "low"
     ],
     [
      "SrcLoad",
      "mild",
      "high"
     ],
     [
      "pLoss",
      "extreme",
      "high"
     ],
     [
      "TotAppByte",
      "extreme",
      "low"
     ]
    ],
    "violated": [
     "g1",
     "g2",
     "g3",
     "g4",
     "g5",
     "g8"
    ],
    "n_fields": 15
   }
  },
  {
   "id": "A15",
   "index": 3,
   "forms": {
    "logic": "attack :- obs(Dur,extreme,high).",
    "fixed wording": "Raise an attack alarm for a flagged record when the duration \"Dur\" is extremely high.",
    "language model": "An attack alarm is raised for a flagged record when the duration \"Dur\" is extremely high."
   },
   "record": {
    "statements": [
     [
      "SrcLoad",
      "elevated",
      "high"
     ],
     [
      "Rate",
      "elevated",
      "high"
     ],
     [
      "SIntPkt",
      "extreme",
      "high"
     ],
     [
      "Dur",
      "mild",
      "low"
     ],
     [
      "SAppBytes",
      "moderate",
      "low"
     ]
    ],
    "violated": [
     "g1",
     "g2",
     "g3",
     "g5",
     "g7"
    ],
    "n_fields": 13
   }
  },
  {
   "id": "A05",
   "index": 4,
   "forms": {
    "logic": "attack :- obs(Is_SYN_ACK,extreme,high).",
    "fixed wording": "Raise an attack alarm for a flagged record when the handshake measure \"Is_SYN_ACK\" is extremely high.",
    "language model": "An attack alarm is raised for a flagged record when the field \"Is_SYN_ACK\" is extremely high."
   },
   "record": {
    "statements": [
     [
      "Scr_bytes",
      "extreme",
      "high"
     ],
     [
      "Des_bytes",
      "extreme",
      "high"
     ],
     [
      "Is_SYN_ACK",
      "extreme",
      "high"
     ],
     [
      "is_with_payload",
      "mild",
      "high"
     ],
     [
      "Scr_packts_ratio",
      "extreme",
      "low"
     ]
    ],
    "violated": [
     "g1",
     "g4"
    ],
    "n_fields": 9
   }
  },
  {
   "id": "A23",
   "index": 5,
   "forms": {
    "logic": "attack :- obs(Is_SYN_ACK,extreme,low), violated(g3).",
    "fixed wording": "Raise an attack alarm for a flagged record when the handshake measure \"Is_SYN_ACK\" is extremely low and some field of requirement group g3 (\"is_with_payload\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the field \"Is_SYN_ACK\" is extremely low and some field of requirement group g3 deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "Duration",
      "extreme",
      "high"
     ],
     [
      "Des_bytes",
      "mild",
      "low"
     ],
     [
      "Is_SYN_ACK",
      "extreme",
      "low"
     ],
     [
      "Scr_pkts",
      "extreme",
      "high"
     ],
     [
      "byte_rate",
      "extreme",
      "low"
     ]
    ],
    "violated": [
     "g1",
     "g4"
    ],
    "n_fields": 8
   }
  },
  {
   "id": "A07",
   "index": 6,
   "forms": {
    "logic": "attack :- obs(SrcJitter,moderate,high), violated(g8).",
    "fixed wording": "Raise an attack alarm for a flagged record when the jitter \"SrcJitter\" is moderately high and some field of requirement group g8 (\"DIntPkt\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the \"SrcJitter\" field, indicating jitter, deviates strongly in the high direction, and some field of requirement group g8 deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "TotBytes",
      "elevated",
      "low"
     ],
     [
      "SrcRate",
      "extreme",
      "low"
     ],
     [
      "SrcJitter",
      "moderate",
      "high"
     ],
     [
      "DIntPkt",
      "moderate",
      "high"
     ],
     [
      "dMeanPktSz",
      "elevated",
      "high"
     ]
    ],
    "violated": [
     "g1",
     "g2",
     "g3",
     "g6",
     "g8"
    ],
    "n_fields": 19
   }
  },
  {
   "id": "A13",
   "index": 7,
   "forms": {
    "logic": "attack :- obs(DstJitter,elevated,low).",
    "fixed wording": "Raise an attack alarm for a flagged record when the jitter \"DstJitter\" is strongly low.",
    "language model": "An attack alarm is raised for a flagged record when the field \"DstJitter\" shows a strongly low deviation from the normal traffic of the device."
   },
   "record": {
    "statements": [
     [
      "TotBytes",
      "mild",
      "high"
     ],
     [
      "Rate",
      "extreme",
      "high"
     ],
     [
      "DstJitter",
      "mild",
      "high"
     ],
     [
      "sMeanPktSz",
      "mild",
      "high"
     ],
     [
      "dMeanPktSz",
      "mild",
      "high"
     ]
    ],
    "violated": [
     "g1",
     "g3",
     "g8"
    ],
    "n_fields": 19
   }
  },
  {
   "id": "A03",
   "index": 8,
   "forms": {
    "logic": "attack :- obs(DstBytes,elevated,low).",
    "fixed wording": "Raise an attack alarm for a flagged record when the volume \"DstBytes\" is strongly low.",
    "language model": "An attack alarm is raised for a flagged record when the field \"DstBytes\" shows a strongly low deviation from normal traffic."
   },
   "record": {
    "statements": [
     [
      "TotPkts",
      "mild",
      "low"
     ],
     [
      "DstBytes",
      "elevated",
      "low"
     ],
     [
      "Rate",
      "elevated",
      "high"
     ],
     [
      "DAppBytes",
      "elevated",
      "low"
     ],
     [
      "TotAppByte",
      "mild",
      "high"
     ]
    ],
    "violated": [
     "g1",
     "g2",
     "g3",
     "g8"
    ],
    "n_fields": 11
   }
  },
  {
   "id": "A21",
   "index": 9,
   "forms": {
    "logic": "attack :- obs(Dur,extreme,low), violated(g8).",
    "fixed wording": "Raise an attack alarm for a flagged record when the duration \"Dur\" is extremely low and some field of requirement group g8 (\"DAppBytes\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the duration \"Dur\" is extremely low and some field of requirement group \"g8\" deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "TotPkts",
      "extreme",
      "low"
     ],
     [
      "Rate",
      "extreme",
      "low"
     ],
     [
      "Dur",
      "extreme",
      "low"
     ],
     [
      "DAppBytes",
      "mild",
      "low"
     ],
     [
      "TotAppByte",
      "extreme",
      "low"
     ]
    ],
    "violated": [
     "g1",
     "g2",
     "g3"
    ],
    "n_fields": 11
   }
  },
  {
   "id": "A11",
   "index": 10,
   "forms": {
    "logic": "attack :- obs(Duration,extreme,low), violated(g3).",
    "fixed wording": "Raise an attack alarm for a flagged record when the duration \"Duration\" is extremely low and some field of requirement group g3 (\"is_with_payload\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the \"Duration\" field deviates extremely low and some field of requirement group \"g3\" deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "Duration",
      "extreme",
      "low"
     ],
     [
      "Is_SYN_ACK",
      "extreme",
      "low"
     ],
     [
      "is_with_payload",
      "extreme",
      "low"
     ],
     [
      "byte_rate",
      "mild",
      "low"
     ],
     [
      "Des_bytes_ratio",
      "mild",
      "low"
     ]
    ],
    "violated": [
     "g1",
     "g3",
     "g4"
    ],
    "n_fields": 9
   }
  },
  {
   "id": "A18",
   "index": 11,
   "forms": {
    "logic": "attack :- obs(Scr_pkts,mild,high).",
    "fixed wording": "Raise an attack alarm for a flagged record when the count \"Scr_pkts\" is slightly high.",
    "language model": "An attack alarm is raised for a flagged record when the field \"Scr_pkts\" shows a slightly high count."
   },
   "record": {
    "statements": [
     [
      "Duration",
      "extreme",
      "high"
     ],
     [
      "Scr_bytes",
      "elevated",
      "high"
     ],
     [
      "Is_SYN_ACK",
      "extreme",
      "high"
     ],
     [
      "Scr_pkts",
      "elevated",
      "high"
     ],
     [
      "byte_rate",
      "elevated",
      "low"
     ]
    ],
    "violated": [
     "g1"
    ],
    "n_fields": 6
   }
  }
 ],
 "B": [
  {
   "id": "B04",
   "index": 0,
   "forms": {
    "logic": "obs(SrcPkts,moderate,low). obs(TotPkts,mild,low). obs(DstBytes,elevated,low). obs(TotBytes,extreme,low). obs(SrcLoad,moderate,low). obs(DstLoad,mild,low). obs(Rate,mild,high). obs(Dur,moderate,low). obs(SAppBytes,extreme,low). obs(DAppBytes,elevated,low). obs(TotAppByte,extreme,low). violated(g1). violated(g2). violated(g8).",
    "fixed wording": "This flagged record deviates from the normal traffic of its device: the count \"SrcPkts\" is moderately low; the count \"TotPkts\" is slightly low; the volume \"DstBytes\" is strongly low; the volume \"TotBytes\" is extremely low; the load \"SrcLoad\" is moderately low; the load \"DstLoad\" is slightly low; the rate \"Rate\" is slightly high; the duration \"Dur\" is moderately low; the volume \"SAppBytes\" is extremely low; the volume \"DAppBytes\" is strongly low; the volume \"TotAppByte\" is extremely low. It violates requirement group g1 (through \"SrcPkts\", \"TotBytes\", \"SrcLoad\", \"Dur\", \"SAppBytes\", \"TotAppByte\"); requirement group g2 (through \"DstBytes\"); requirement group g8 (through \"DAppBytes\").",
    "language model": "The network record indicates that the \"SrcPkts\" and \"TotPkts\" fields are moderately low, while the \"DstBytes\" and \"TotBytes\" fields show an elevated and extreme deviation from normal traffic, respectively, all in a low direction. Additionally, the \"SrcLoad\" and \"DstLoad\" fields are moderately low, and the \"Rate\" field is mildly high, with a moderate duration. The \"SAppBytes\" and \"DAppBytes\" fields are extreme and elevated, respectively, with a low direction, and the \"TotAppByte\" field is extreme. This record violates requirement groups g1, g2, and g8, suggesting significant deviations in traffic patterns and load that may indicate potential security concerns or network performance issues."
   },
   "target": "DstBytes"
  },
  {
   "id": "B07",
   "index": 1,
   "forms": {
    "logic": "obs(Duration,extreme,low). obs(Scr_bytes,extreme,low). obs(Des_bytes,elevated,high). obs(Is_SYN_ACK,mild,high). obs(byte_rate,extreme,high). obs(Scr_packts_ratio,moderate,low). obs(Des_bytes_ratio,extreme,high). violated(g1). violated(g4).",
    "fixed wording": "This flagged record deviates from the normal traffic of its device: the duration \"Duration\" is extremely low; the volume \"Scr_bytes\" is extremely low; the volume \"Des_bytes\" is strongly high; the handshake measure \"Is_SYN_ACK\" is slightly high; the load \"byte_rate\" is extremely high; the field \"Scr_packts_ratio\" is moderately low; the field \"Des_bytes_ratio\" is extremely high. It violates requirement group g1 (through \"Duration\", \"Scr_bytes\", \"Des_bytes\", \"byte_rate\"); requirement group g4 (through \"Scr_packts_ratio\", \"Des_bytes_ratio\").",
    "language model": "The network record indicates that the \"Duration\" field is extremely low, suggesting an abnormal duration of traffic, while the \"Scr_bytes\" and \"Des_bytes\" fields are both at an extreme level, indicating a significantly higher than normal volume of scrubbed and destination bytes, respectively. Additionally, the \"Is_SYN_ACK\" field shows a mildly high level, which could point to an unusual rate of SYN-ACK handshakes. The \"byte_rate\" field is also extremely high, indicating an unusually high load. The \"Scr_packts_ratio\" field is moderately low, which may suggest a deviation in the scrubbed packet count ratio. Lastly, the \"Des_bytes_ratio\" field is at an extreme level, indicating a substantially higher than normal ratio of destination bytes. This record violates requirement groups g1 and g4, which likely pertain to thresholds for these specific fields."
   },
   "target": "Duration"
  },
  {
   "id": "B09",
   "index": 2,
   "forms": {
    "logic": "obs(Duration,mild,high). obs(Scr_bytes,moderate,high). obs(Des_bytes,mild,high). obs(Is_SYN_ACK,mild,high). obs(byte_rate,moderate,low). obs(Scr_packts_ratio,elevated,low). obs(Des_bytes_ratio,elevated,low). violated(g1). violated(g4).",
    "fixed wording": "This flagged record deviates from the normal traffic of its device: the duration \"Duration\" is slightly high; the volume \"Scr_bytes\" is moderately high; the volume \"Des_bytes\" is slightly high; the handshake measure \"Is_SYN_ACK\" is slightly high; the load \"byte_rate\" is moderately low; the field \"Scr_packts_ratio\" is strongly low; the field \"Des_bytes_ratio\" is strongly low. It violates requirement group g1 (through \"Scr_bytes\", \"byte_rate\"); requirement group g4 (through \"Scr_packts_ratio\", \"Des_bytes_ratio\").",
    "language model": "The network record indicates that the \"Duration\" field shows a moderately high deviation from normal traffic levels, while the \"Scr_bytes\" and \"Des_bytes\" fields both exhibit a mild increase in abnormal traffic. Additionally, the \"Is_SYN_ACK\" and \"byte_rate\" fields are moderately high, and the \"Scr_packts_ratio\" and \"Des_bytes_ratio\" fields are strongly low, deviating from expected levels. This pattern of deviations in the network record violates the requirements outlined in groups g1 and g4."
   },
   "target": "byte_rate"
  }
 ],
 "C": [
  {
   "id": "C01",
   "index": 0,
   "sentence": "Raise an attack alarm for a flagged record when the duration \"Dur\" is slightly low.",
   "benign_per_100000": 68,
   "recall_percent": 1
  },
  {
   "id": "C06",
   "index": 1,
   "sentence": "Raise an attack alarm for a flagged record when the count \"SrcPkts\" is strongly high.",
   "benign_per_100000": 258,
   "recall_percent": 88
  },
  {
   "id": "C12",
   "index": 2,
   "sentence": "Raise an attack alarm for a flagged record when the volume \"Scr_bytes\" is extremely high.",
   "benign_per_100000": 800,
   "recall_percent": 73
  }
 ]
};
