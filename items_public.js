window.STUDY_ITEMS = {
 "study": "sas_v6 S12a",
 "version": "6b8162deb58d",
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
    "logic": "attack :- obs(receive_jitter,mild,high).",
    "fixed wording": "Raise an attack alarm for a flagged record when the jitter \"receive_jitter\" is slightly high.",
    "language model": "An attack alarm is raised for a flagged record when the field \"receive_jitter\" shows a slightly high jitter."
   },
   "record": {
    "statements": [
     [
      "packets_sent",
      "extreme",
      "high"
     ],
     [
      "total_packets",
      "elevated",
      "high"
     ],
     [
      "receive_packet_rate",
      "moderate",
      "low"
     ],
     [
      "receive_jitter",
      "mild",
      "high"
     ],
     [
      "total_data",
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
    "logic": "attack :- obs(receive_packet_rate,moderate,high), violated(g9).",
    "fixed wording": "Raise an attack alarm for a flagged record when the rate \"receive_packet_rate\" is moderately high and some field of requirement group g9 (\"reply_delay\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the \"receive_packet_rate\" field deviates strongly in a high direction and some field of requirement group g9 deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "receive_packet_rate",
      "elevated",
      "high"
     ],
     [
      "send_jitter",
      "moderate",
      "high"
     ],
     [
      "reply_delay",
      "extreme",
      "high"
     ],
     [
      "total_data",
      "elevated",
      "high"
     ],
     [
      "send_packet_size",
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
    "logic": "attack :- obs(send_bit_rate,mild,high), violated(g4).",
    "fixed wording": "Raise an attack alarm for a flagged record when the load \"send_bit_rate\" is slightly high and some field of requirement group g4 (\"packet_loss\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the \"send_bit_rate\" field is slightly high and some field of requirement group g4 deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "total_packets",
      "mild",
      "low"
     ],
     [
      "bytes_received",
      "extreme",
      "low"
     ],
     [
      "send_bit_rate",
      "mild",
      "high"
     ],
     [
      "packet_loss",
      "extreme",
      "high"
     ],
     [
      "total_data",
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
    "fixed wording": "Raise an attack alarm for a flagged record when the duration \"connection_time\" is extremely high.",
    "language model": "An attack alarm is raised for a flagged record when the duration \"connection_time\" is extremely high."
   },
   "record": {
    "statements": [
     [
      "send_bit_rate",
      "elevated",
      "high"
     ],
     [
      "packet_rate",
      "elevated",
      "high"
     ],
     [
      "send_gap",
      "extreme",
      "high"
     ],
     [
      "connection_time",
      "mild",
      "low"
     ],
     [
      "data_sent",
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
    "fixed wording": "Raise an attack alarm for a flagged record when the handshake measure \"handshake_replies\" is extremely high.",
    "language model": "An attack alarm is raised for a flagged record when the field \"handshake_replies\" is extremely high."
   },
   "record": {
    "statements": [
     [
      "bytes_sent",
      "extreme",
      "high"
     ],
     [
      "bytes_received",
      "extreme",
      "high"
     ],
     [
      "handshake_replies",
      "extreme",
      "high"
     ],
     [
      "data_packets",
      "mild",
      "high"
     ],
     [
      "sent_packet_ratio",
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
    "fixed wording": "Raise an attack alarm for a flagged record when the handshake measure \"handshake_replies\" is extremely low and some field of requirement group g3 (\"data_packets\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the field \"handshake_replies\" is extremely low and some field of requirement group g3 deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "connection_time",
      "extreme",
      "high"
     ],
     [
      "bytes_received",
      "mild",
      "low"
     ],
     [
      "handshake_replies",
      "extreme",
      "low"
     ],
     [
      "packets_sent",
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
    "logic": "attack :- obs(send_jitter,moderate,high), violated(g8).",
    "fixed wording": "Raise an attack alarm for a flagged record when the jitter \"send_jitter\" is moderately high and some field of requirement group g8 (\"receive_gap\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the \"send_jitter\" field, indicating jitter, deviates strongly in the high direction, and some field of requirement group g8 deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "total_bytes",
      "elevated",
      "low"
     ],
     [
      "send_packet_rate",
      "extreme",
      "low"
     ],
     [
      "send_jitter",
      "moderate",
      "high"
     ],
     [
      "receive_gap",
      "moderate",
      "high"
     ],
     [
      "receive_packet_size",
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
    "logic": "attack :- obs(receive_jitter,elevated,low).",
    "fixed wording": "Raise an attack alarm for a flagged record when the jitter \"receive_jitter\" is strongly low.",
    "language model": "An attack alarm is raised for a flagged record when the field \"receive_jitter\" shows a strongly low deviation from the normal traffic of the device."
   },
   "record": {
    "statements": [
     [
      "total_bytes",
      "mild",
      "high"
     ],
     [
      "packet_rate",
      "extreme",
      "high"
     ],
     [
      "receive_jitter",
      "mild",
      "high"
     ],
     [
      "send_packet_size",
      "mild",
      "high"
     ],
     [
      "receive_packet_size",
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
    "fixed wording": "Raise an attack alarm for a flagged record when the volume \"bytes_received\" is strongly low.",
    "language model": "An attack alarm is raised for a flagged record when the field \"bytes_received\" shows a strongly low deviation from normal traffic."
   },
   "record": {
    "statements": [
     [
      "total_packets",
      "mild",
      "low"
     ],
     [
      "bytes_received",
      "elevated",
      "low"
     ],
     [
      "packet_rate",
      "elevated",
      "high"
     ],
     [
      "data_received",
      "elevated",
      "low"
     ],
     [
      "total_data",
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
    "fixed wording": "Raise an attack alarm for a flagged record when the duration \"connection_time\" is extremely low and some field of requirement group g8 (\"data_received\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the duration \"connection_time\" is extremely low and some field of requirement group \"g8\" deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "total_packets",
      "extreme",
      "low"
     ],
     [
      "packet_rate",
      "extreme",
      "low"
     ],
     [
      "connection_time",
      "extreme",
      "low"
     ],
     [
      "data_received",
      "mild",
      "low"
     ],
     [
      "total_data",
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
    "fixed wording": "Raise an attack alarm for a flagged record when the duration \"connection_time\" is extremely low and some field of requirement group g3 (\"data_packets\") deviates at least moderately.",
    "language model": "An attack alarm is raised for a flagged record when the \"connection_time\" field deviates extremely low and some field of requirement group \"g3\" deviates at least moderately."
   },
   "record": {
    "statements": [
     [
      "connection_time",
      "extreme",
      "low"
     ],
     [
      "handshake_replies",
      "extreme",
      "low"
     ],
     [
      "data_packets",
      "extreme",
      "low"
     ],
     [
      "byte_rate",
      "mild",
      "low"
     ],
     [
      "received_byte_ratio",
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
    "fixed wording": "Raise an attack alarm for a flagged record when the count \"packets_sent\" is slightly high.",
    "language model": "An attack alarm is raised for a flagged record when the field \"packets_sent\" shows a slightly high count."
   },
   "record": {
    "statements": [
     [
      "connection_time",
      "extreme",
      "high"
     ],
     [
      "bytes_sent",
      "elevated",
      "high"
     ],
     [
      "handshake_replies",
      "extreme",
      "high"
     ],
     [
      "packets_sent",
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
    "logic": "obs(packets_sent,moderate,low). obs(total_packets,mild,low). obs(bytes_received,elevated,low). obs(total_bytes,extreme,low). obs(send_bit_rate,moderate,low). obs(receive_bit_rate,mild,low). obs(packet_rate,mild,high). obs(connection_time,moderate,low). obs(data_sent,extreme,low). obs(data_received,elevated,low). obs(total_data,extreme,low). violated(g1). violated(g2). violated(g8).",
    "fixed wording": "This flagged record deviates from the normal traffic of its device: the count \"packets_sent\" is moderately low; the count \"total_packets\" is slightly low; the volume \"bytes_received\" is strongly low; the volume \"total_bytes\" is extremely low; the load \"send_bit_rate\" is moderately low; the load \"receive_bit_rate\" is slightly low; the rate \"packet_rate\" is slightly high; the duration \"connection_time\" is moderately low; the volume \"data_sent\" is extremely low; the volume \"data_received\" is strongly low; the volume \"total_data\" is extremely low. It violates requirement group g1 (through \"packets_sent\", \"total_bytes\", \"send_bit_rate\", \"connection_time\", \"data_sent\", \"total_data\"); requirement group g2 (through \"bytes_received\"); requirement group g8 (through \"data_received\").",
    "language model": "The network record indicates that the \"packets_sent\" and \"total_packets\" fields are moderately low, while the \"bytes_received\" and \"total_bytes\" fields show an elevated and extreme deviation from normal traffic, respectively, all in a low direction. Additionally, the \"send_bit_rate\" and \"receive_bit_rate\" fields are moderately low, and the \"packet_rate\" field is mildly high, with a moderate duration. The \"data_sent\" and \"data_received\" fields are extreme and elevated, respectively, with a low direction, and the \"total_data\" field is extreme. This record violates requirement groups g1, g2, and g8, suggesting significant deviations in traffic patterns and load that may indicate potential security concerns or network performance issues."
   },
   "target": "bytes_received"
  },
  {
   "id": "B07",
   "index": 1,
   "forms": {
    "logic": "obs(connection_time,extreme,low). obs(bytes_sent,extreme,low). obs(bytes_received,elevated,high). obs(handshake_replies,mild,high). obs(byte_rate,extreme,high). obs(sent_packet_ratio,moderate,low). obs(received_byte_ratio,extreme,high). violated(g1). violated(g4).",
    "fixed wording": "This flagged record deviates from the normal traffic of its device: the duration \"connection_time\" is extremely low; the volume \"bytes_sent\" is extremely low; the volume \"bytes_received\" is strongly high; the handshake measure \"handshake_replies\" is slightly high; the load \"byte_rate\" is extremely high; the field \"sent_packet_ratio\" is moderately low; the field \"received_byte_ratio\" is extremely high. It violates requirement group g1 (through \"connection_time\", \"bytes_sent\", \"bytes_received\", \"byte_rate\"); requirement group g4 (through \"sent_packet_ratio\", \"received_byte_ratio\").",
    "language model": "The network record indicates that the \"connection_time\" field is extremely low, suggesting an abnormal duration of traffic, while the \"bytes_sent\" and \"bytes_received\" fields are both at an extreme level, indicating a significantly higher than normal volume of scrubbed and destination bytes, respectively. Additionally, the \"handshake_replies\" field shows a mildly high level, which could point to an unusual rate of SYN-ACK handshakes. The \"byte_rate\" field is also extremely high, indicating an unusually high load. The \"sent_packet_ratio\" field is moderately low, which may suggest a deviation in the scrubbed packet count ratio. Lastly, the \"received_byte_ratio\" field is at an extreme level, indicating a substantially higher than normal ratio of destination bytes. This record violates requirement groups g1 and g4, which likely pertain to thresholds for these specific fields."
   },
   "target": "connection_time"
  },
  {
   "id": "B09",
   "index": 2,
   "forms": {
    "logic": "obs(connection_time,mild,high). obs(bytes_sent,moderate,high). obs(bytes_received,mild,high). obs(handshake_replies,mild,high). obs(byte_rate,moderate,low). obs(sent_packet_ratio,elevated,low). obs(received_byte_ratio,elevated,low). violated(g1). violated(g4).",
    "fixed wording": "This flagged record deviates from the normal traffic of its device: the duration \"connection_time\" is slightly high; the volume \"bytes_sent\" is moderately high; the volume \"bytes_received\" is slightly high; the handshake measure \"handshake_replies\" is slightly high; the load \"byte_rate\" is moderately low; the field \"sent_packet_ratio\" is strongly low; the field \"received_byte_ratio\" is strongly low. It violates requirement group g1 (through \"bytes_sent\", \"byte_rate\"); requirement group g4 (through \"sent_packet_ratio\", \"received_byte_ratio\").",
    "language model": "The network record indicates that the \"connection_time\" field shows a moderately high deviation from normal traffic levels, while the \"bytes_sent\" and \"bytes_received\" fields both exhibit a mild increase in abnormal traffic. Additionally, the \"handshake_replies\" and \"byte_rate\" fields are moderately high, and the \"sent_packet_ratio\" and \"received_byte_ratio\" fields are strongly low, deviating from expected levels. This pattern of deviations in the network record violates the requirements outlined in groups g1 and g4."
   },
   "target": "byte_rate"
  }
 ],
 "C": [
  {
   "id": "C01",
   "index": 0,
   "sentence": "Raise an attack alarm for a flagged record when the duration \"connection_time\" is slightly low.",
   "benign_per_100000": 68,
   "recall_percent": 1
  },
  {
   "id": "C06",
   "index": 1,
   "sentence": "Raise an attack alarm for a flagged record when the count \"packets_sent\" is strongly high.",
   "benign_per_100000": 258,
   "recall_percent": 88
  },
  {
   "id": "C12",
   "index": 2,
   "sentence": "Raise an attack alarm for a flagged record when the volume \"bytes_sent\" is extremely high.",
   "benign_per_100000": 800,
   "recall_percent": 73
  }
 ]
};
