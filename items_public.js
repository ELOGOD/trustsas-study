window.STUDY_ITEMS = {
 "study": "sas_v6 S12a",
 "version": "78690e3ce82d",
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
    "logic": "attack :- obs(uneven_receive_timing,mild,high).",
    "fixed wording": "Raise an attack alarm for a flagged record when the jitter \"uneven receive timing\" is slightly high.",
    "language model": "An attack alarm is raised for a flagged record when the field \"uneven receive timing\" shows a slightly high jitter."
   },
   "record": {
    "statements": [
     [
      "packets sent",
      "extreme",
      "high"
     ],
     [
      "packets in total",
      "elevated",
      "high"
     ],
     [
      "packets per second received",
      "moderate",
      "low"
     ],
     [
      "uneven receive timing",
      "mild",
      "high"
     ],
     [
      "data bytes in total",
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
    "logic": "attack :- obs(packets_per_second_received,moderate,high), violated(g9).",
    "fixed wording": "Raise an attack alarm for a flagged record when the rate \"packets per second received\" is moderately high and some field of requirement group g9 (\"reply delay\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the \"packets per second received\" field deviates strongly in a high direction and some field of requirement group g9 deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "packets per second received",
      "elevated",
      "high"
     ],
     [
      "uneven send timing",
      "moderate",
      "high"
     ],
     [
      "reply delay",
      "extreme",
      "high"
     ],
     [
      "data bytes in total",
      "elevated",
      "high"
     ],
     [
      "average packet size sent",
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
    "logic": "attack :- obs(bits_per_second_sent,mild,high), violated(g4).",
    "fixed wording": "Raise an attack alarm for a flagged record when the load \"bits per second sent\" is slightly high and some field of requirement group g4 (\"share of packets lost\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the \"bits per second sent\" field is slightly high and some field of requirement group g4 deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "packets in total",
      "mild",
      "low"
     ],
     [
      "bytes received",
      "extreme",
      "low"
     ],
     [
      "bits per second sent",
      "mild",
      "high"
     ],
     [
      "share of packets lost",
      "extreme",
      "high"
     ],
     [
      "data bytes in total",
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
    "logic": "attack :- obs(connection_time,extreme,high).",
    "fixed wording": "Raise an attack alarm for a flagged record when the duration \"connection time\" is extremely high.",
    "language model": "An attack alarm is raised for a flagged record when the duration \"connection time\" is extremely high."
   },
   "record": {
    "statements": [
     [
      "bits per second sent",
      "elevated",
      "high"
     ],
     [
      "packets per second",
      "elevated",
      "high"
     ],
     [
      "gap between packets sent",
      "extreme",
      "high"
     ],
     [
      "connection time",
      "mild",
      "low"
     ],
     [
      "data bytes sent",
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
    "logic": "attack :- obs(handshake_replies,extreme,high).",
    "fixed wording": "Raise an attack alarm for a flagged record when the handshake measure \"handshake replies\" is extremely high.",
    "language model": "An attack alarm is raised for a flagged record when the field \"handshake replies\" is extremely high."
   },
   "record": {
    "statements": [
     [
      "bytes sent",
      "extreme",
      "high"
     ],
     [
      "bytes received",
      "extreme",
      "high"
     ],
     [
      "handshake replies",
      "extreme",
      "high"
     ],
     [
      "packets with data",
      "mild",
      "high"
     ],
     [
      "sent packet ratio",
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
    "logic": "attack :- obs(handshake_replies,extreme,low), violated(g3).",
    "fixed wording": "Raise an attack alarm for a flagged record when the handshake measure \"handshake replies\" is extremely low and some field of requirement group g3 (\"packets with data\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the field \"handshake replies\" is extremely low and some field of requirement group g3 deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "connection time",
      "extreme",
      "high"
     ],
     [
      "bytes received",
      "mild",
      "low"
     ],
     [
      "handshake replies",
      "extreme",
      "low"
     ],
     [
      "packets sent",
      "extreme",
      "high"
     ],
     [
      "bytes per second",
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
    "logic": "attack :- obs(uneven_send_timing,moderate,high), violated(g8).",
    "fixed wording": "Raise an attack alarm for a flagged record when the jitter \"uneven send timing\" is moderately high and some field of requirement group g8 (\"gap between packets received\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the \"uneven send timing\" field, indicating jitter, deviates strongly in the high direction, and some field of requirement group g8 deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "bytes in total",
      "elevated",
      "low"
     ],
     [
      "packets per second sent",
      "extreme",
      "low"
     ],
     [
      "uneven send timing",
      "moderate",
      "high"
     ],
     [
      "gap between packets received",
      "moderate",
      "high"
     ],
     [
      "average packet size received",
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
    "logic": "attack :- obs(uneven_receive_timing,elevated,low).",
    "fixed wording": "Raise an attack alarm for a flagged record when the jitter \"uneven receive timing\" is strongly low.",
    "language model": "An attack alarm is raised for a flagged record when the field \"uneven receive timing\" shows a strongly low deviation from the normal traffic of the device."
   },
   "record": {
    "statements": [
     [
      "bytes in total",
      "mild",
      "high"
     ],
     [
      "packets per second",
      "extreme",
      "high"
     ],
     [
      "uneven receive timing",
      "mild",
      "high"
     ],
     [
      "average packet size sent",
      "mild",
      "high"
     ],
     [
      "average packet size received",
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
    "logic": "attack :- obs(bytes_received,elevated,low).",
    "fixed wording": "Raise an attack alarm for a flagged record when the volume \"bytes received\" is strongly low.",
    "language model": "An attack alarm is raised for a flagged record when the field \"bytes received\" shows a strongly low deviation from normal traffic."
   },
   "record": {
    "statements": [
     [
      "packets in total",
      "mild",
      "low"
     ],
     [
      "bytes received",
      "elevated",
      "low"
     ],
     [
      "packets per second",
      "elevated",
      "high"
     ],
     [
      "data bytes received",
      "elevated",
      "low"
     ],
     [
      "data bytes in total",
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
    "logic": "attack :- obs(connection_time,extreme,low), violated(g8).",
    "fixed wording": "Raise an attack alarm for a flagged record when the duration \"connection time\" is extremely low and some field of requirement group g8 (\"data bytes received\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the duration \"connection time\" is extremely low and some field of requirement group \"g8\" deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "packets in total",
      "extreme",
      "low"
     ],
     [
      "packets per second",
      "extreme",
      "low"
     ],
     [
      "connection time",
      "extreme",
      "low"
     ],
     [
      "data bytes received",
      "mild",
      "low"
     ],
     [
      "data bytes in total",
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
    "logic": "attack :- obs(connection_time,extreme,low), violated(g3).",
    "fixed wording": "Raise an attack alarm for a flagged record when the duration \"connection time\" is extremely low and some field of requirement group g3 (\"packets with data\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the \"connection time\" field deviates extremely low and some field of requirement group \"g3\" deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "connection time",
      "extreme",
      "low"
     ],
     [
      "handshake replies",
      "extreme",
      "low"
     ],
     [
      "packets with data",
      "extreme",
      "low"
     ],
     [
      "bytes per second",
      "mild",
      "low"
     ],
     [
      "received byte ratio",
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
    "logic": "attack :- obs(packets_sent,mild,high).",
    "fixed wording": "Raise an attack alarm for a flagged record when the count \"packets sent\" is slightly high.",
    "language model": "An attack alarm is raised for a flagged record when the field \"packets sent\" shows a slightly high count."
   },
   "record": {
    "statements": [
     [
      "connection time",
      "extreme",
      "high"
     ],
     [
      "bytes sent",
      "elevated",
      "high"
     ],
     [
      "handshake replies",
      "extreme",
      "high"
     ],
     [
      "packets sent",
      "elevated",
      "high"
     ],
     [
      "bytes per second",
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
    "logic": "obs(packets_sent,moderate,low). obs(packets_in_total,mild,low). obs(bytes_received,elevated,low). obs(bytes_in_total,extreme,low). obs(bits_per_second_sent,moderate,low). obs(bits_per_second_received,mild,low). obs(packets_per_second,mild,high). obs(connection_time,moderate,low). obs(data_bytes_sent,extreme,low). obs(data_bytes_received,elevated,low). obs(data_bytes_in_total,extreme,low). violated(g1). violated(g2). violated(g8).",
    "fixed wording": "This flagged record deviates from the normal traffic of its device: the count \"packets sent\" is moderately low; the count \"packets in total\" is slightly low; the volume \"bytes received\" is strongly low; the volume \"bytes in total\" is extremely low; the load \"bits per second sent\" is moderately low; the load \"bits per second received\" is slightly low; the rate \"packets per second\" is slightly high; the duration \"connection time\" is moderately low; the volume \"data bytes sent\" is extremely low; the volume \"data bytes received\" is strongly low; the volume \"data bytes in total\" is extremely low. It violates requirement group g1 (through \"packets sent\", \"bytes in total\", \"bits per second sent\", \"connection time\", \"data bytes sent\", \"data bytes in total\"); requirement group g2 (through \"bytes received\"); requirement group g8 (through \"data bytes received\").",
    "language model": "The network record indicates that the \"packets sent\" and \"packets in total\" fields are moderately low, while the \"bytes received\" and \"bytes in total\" fields show an elevated and extreme deviation from normal traffic, respectively, all in a low direction. Additionally, the \"bits per second sent\" and \"bits per second received\" fields are moderately low, and the \"packets per second\" field is mildly high, with a moderate duration. The \"data bytes sent\" and \"data bytes received\" fields are extreme and elevated, respectively, with a low direction, and the \"data bytes in total\" field is extreme. This record violates requirement groups g1, g2, and g8, suggesting significant deviations in traffic patterns and load that may indicate potential security concerns or network performance issues."
   },
   "target": "bytes received"
  },
  {
   "id": "B07",
   "index": 1,
   "forms": {
    "logic": "obs(connection_time,extreme,low). obs(bytes_sent,extreme,low). obs(bytes_received,elevated,high). obs(handshake_replies,mild,high). obs(bytes_per_second,extreme,high). obs(sent_packet_ratio,moderate,low). obs(received_byte_ratio,extreme,high). violated(g1). violated(g4).",
    "fixed wording": "This flagged record deviates from the normal traffic of its device: the duration \"connection time\" is extremely low; the volume \"bytes sent\" is extremely low; the volume \"bytes received\" is strongly high; the handshake measure \"handshake replies\" is slightly high; the load \"bytes per second\" is extremely high; the field \"sent packet ratio\" is moderately low; the field \"received byte ratio\" is extremely high. It violates requirement group g1 (through \"connection time\", \"bytes sent\", \"bytes received\", \"bytes per second\"); requirement group g4 (through \"sent packet ratio\", \"received byte ratio\").",
    "language model": "The network record indicates that the \"connection time\" field is extremely low, suggesting an abnormal duration of traffic, while the \"bytes sent\" and \"bytes received\" fields are both at an extreme level, indicating a significantly higher than normal volume of scrubbed and destination bytes, respectively. Additionally, the \"handshake replies\" field shows a mildly high level, which could point to an unusual rate of SYN-ACK handshakes. The \"bytes per second\" field is also extremely high, indicating an unusually high load. The \"sent packet ratio\" field is moderately low, which may suggest a deviation in the scrubbed packet count ratio. Lastly, the \"received byte ratio\" field is at an extreme level, indicating a substantially higher than normal ratio of destination bytes. This record violates requirement groups g1 and g4, which likely pertain to thresholds for these specific fields."
   },
   "target": "connection time"
  },
  {
   "id": "B09",
   "index": 2,
   "forms": {
    "logic": "obs(connection_time,mild,high). obs(bytes_sent,moderate,high). obs(bytes_received,mild,high). obs(handshake_replies,mild,high). obs(bytes_per_second,moderate,low). obs(sent_packet_ratio,elevated,low). obs(received_byte_ratio,elevated,low). violated(g1). violated(g4).",
    "fixed wording": "This flagged record deviates from the normal traffic of its device: the duration \"connection time\" is slightly high; the volume \"bytes sent\" is moderately high; the volume \"bytes received\" is slightly high; the handshake measure \"handshake replies\" is slightly high; the load \"bytes per second\" is moderately low; the field \"sent packet ratio\" is strongly low; the field \"received byte ratio\" is strongly low. It violates requirement group g1 (through \"bytes sent\", \"bytes per second\"); requirement group g4 (through \"sent packet ratio\", \"received byte ratio\").",
    "language model": "The network record indicates that the \"connection time\" field shows a moderately high deviation from normal traffic levels, while the \"bytes sent\" and \"bytes received\" fields both exhibit a mild increase in abnormal traffic. Additionally, the \"handshake replies\" and \"bytes per second\" fields are moderately high, and the \"sent packet ratio\" and \"received byte ratio\" fields are strongly low, deviating from expected levels. This pattern of deviations in the network record violates the requirements outlined in groups g1 and g4."
   },
   "target": "bytes per second"
  }
 ],
 "C": [
  {
   "id": "C01",
   "index": 0,
   "sentence": "Raise an attack alarm for a flagged record when the duration \"connection time\" is slightly low.",
   "benign_per_100000": 68,
   "recall_percent": 1
  },
  {
   "id": "C06",
   "index": 1,
   "sentence": "Raise an attack alarm for a flagged record when the count \"packets sent\" is strongly high.",
   "benign_per_100000": 258,
   "recall_percent": 88
  },
  {
   "id": "C12",
   "index": 2,
   "sentence": "Raise an attack alarm for a flagged record when the volume \"bytes sent\" is extremely high.",
   "benign_per_100000": 800,
   "recall_percent": 73
  }
 ]
};
