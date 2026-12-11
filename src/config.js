// ===== CENTRAL WEDDING CONFIG — edit everything here =====
// Values marked PLACEHOLDER are not from your invitation card: replace them.
export default {
  bride: 'Rouzana Z',
  groom: 'Irshad Hussain M A',
  brideParentsNames: 'Abdul Zubair K.M. & Zubaida K.I.',
  brideHome: '',                                   // PLACEHOLDER: bride's family home address (shown only if filled)
  brideInvitationMessage: 'Cordially inviting you to the auspicious occasion of the wedding of our daughter', // PLACEHOLDER wording, edit freely
  brideParents: 'D/O Abdul Zubair K.M. & Zubaida K.I.',
  groomParents: 'Mr. Abdulla Pakra & Mrs. Safiya',
  groomHome: 'Ramseena Mahal, Mukkunnoth, PO Bare, Udma',
  groomNote: 'Grand S/O. Late Muhammed Kunhi Pakra & Late Muhammed Kunhi P.M',
  bestWishes: 'Haanin Souban, Inaaya Maryam',
  invitationMessage: 'Cordially inviting you to the auspicious occasion of the wedding of our son',
  opening: 'In the name of Allah, the most beneficent, the most merciful',
  // Countdown target. Time is a PLACEHOLDER (card says "After Asar Namaz"). Use +04:00-style offset for the venue's time zone.
  dateISO: '2027-01-08T16:00:00+05:30',
  dateLabel: 'Friday, January 8, 2027',
  timeLabel: 'After Asar Namaz (1448, Rajab 30)',
  nikkahTime: 'After Asar Namaz',                  // shown large in the Nikkah section; replace with exact clock time when known
  receptionLabel: 'Reception: after Nikah',
  venueName: 'Wind Valley Resort',
  venueAddress: 'Wind Valley Resort, Cherkala',   // PLACEHOLDER: add full street address
  mapsLink: '',                                    // PLACEHOLDER: paste Google Maps link (falls back to a name search)
  whatsapp: '',                                    // PLACEHOLDER: digits with country code, e.g. 919XXXXXXXXX
  rsvpMessage: 'Assalamu alaikum, we will be attending the wedding insha Allah.',
  // Music starts when the guest taps the opening button: `intro` plays once, then `loop` repeats forever.
  music: {intro:'/assets/music/zariya.mp3', loop:'/assets/music/mashup.mp3'},
  entranceVideo: '',                               // e.g. '/assets/entrance.mp4' (+ optional entranceVideoWebm)
  entranceVideoWebm: '',
  stage: '/assets/stage.jpg',
  portrait: '/assets/portrait.png',                // static couple-on-stage image used when no entrance video exists
  gallery: [ // PLACEHOLDER: add original photos
    {src:'/assets/portrait.png',note:'our day'},
    {src:'',note:'photo 2'},{src:'',note:'photo 3'},{src:'',note:'photo 4'},{src:'',note:'photo 5'},
  ],
};
