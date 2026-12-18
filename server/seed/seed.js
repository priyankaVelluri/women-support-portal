import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Admin from '../src/models/Admin.js';
import Resource from '../src/models/Resource.js';

dotenv.config();

// Starter records use official Government of India sources checked against official Government of India pages on 17 Dec 2026.
// Always revisit the official pages before publishing changes or relying on eligibility details.
const starterResources = [
  // Women's rights and official legal information
  { title: 'India Code – Central laws and legal rights', category: "Women's Rights", description: 'India Code is the official repository for Central Acts and subordinate legislation. Read the text of relevant laws and consult a qualified legal professional or legal services authority for advice about an individual situation.', websiteLink: 'https://www.indiacode.nic.in/' },
  { title: 'National Commission for Women (NCW)', category: "Women's Rights", description: 'The National Commission for Women is a statutory body working to protect and promote women’s rights. Use its official website for current complaint procedures, notices, publications and contact information.', websiteLink: 'https://www.ncw.gov.in/' },
  { title: 'SHe-Box – Workplace Sexual Harassment Complaint Portal', category: "Women's Rights", description: 'The Government of India SHe-Box portal provides a route for women to submit complaints relating to sexual harassment at the workplace. Read the current instructions and eligibility on the official portal before submitting a complaint.', websiteLink: 'https://shebox.wcd.gov.in/' },
  { title: 'National Legal Services Authority – Know Your Legal Aid Rights', category: "Women's Rights", description: 'NALSA coordinates legal services for eligible people through State and District Legal Services Authorities. Check the official website for eligibility, legal aid information and local authority contacts.', contactNumber: '15100', websiteLink: 'https://nalsa.gov.in/' },

  // Government schemes – official Government of India information
  { title: 'Mission Shakti – Women Safety, Security and Empowerment', category: 'Government Schemes', description: 'Mission Shakti is the Government of India umbrella programme for women’s safety, security and empowerment. Sambal includes One Stop Centres, Women Helpline, Beti Bachao Beti Padhao and Nari Adalats; Samarthya includes PMMVY, Sakhi Niwas, Palna and other empowerment components. Check the official portal for current services and local availability.', websiteLink: 'https://missionshakti.wcd.gov.in/' },
  { title: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)', category: 'Government Schemes', description: 'PMMVY is a maternity benefit scheme under the Ministry of Women and Child Development. Benefits and eligibility depend on current official guidelines; review the latest Ministry information and apply only through authorised channels.', websiteLink: 'https://www.wcd.gov.in/public/women/pradhan-mantri-matru-vandana-yojna' },
  { title: 'Beti Bachao Beti Padhao (BBBP)', category: 'Government Schemes', description: 'Beti Bachao Beti Padhao promotes the value, protection, education and empowerment of the girl child. Refer to the Ministry of Women and Child Development for current programme information and official materials.', websiteLink: 'https://www.wcd.gov.in/' },
  { title: 'Sakhi Niwas – Working Women Hostel', category: 'Government Schemes', description: 'Sakhi Niwas is a Mission Shakti component intended to support safe and affordable accommodation for working women. Availability, admission conditions and facilities depend on local implementation; contact the relevant State or District authority.', websiteLink: 'https://missionshakti.wcd.gov.in/' },
  { title: 'Lakhpati Didi – Women Self-Help Group Livelihood Initiative', category: 'Government Schemes', description: 'Lakhpati Didi is linked to the Deendayal Antyodaya Yojana–National Rural Livelihoods Mission and supports women in Self-Help Groups to build sustainable livelihoods and income. Check the Ministry of Rural Development and DAY-NRLM channels for current programme details.', websiteLink: 'https://www.rural.gov.in/' },
  { title: 'Sukanya Samriddhi Yojana', category: 'Government Schemes', description: 'Sukanya Samriddhi Yojana is a savings scheme for the girl child administered through authorised banks and post offices. Review current eligibility, account-opening rules and operational instructions from the Government of India’s National Savings Institute.', websiteLink: 'https://nsiindia.gov.in/' },

  // Helplines listed by Government of India portals
  { title: 'Women Helpline – 181', category: 'Helplines', description: 'Women Helpline 181 provides support and information to women in distress and can connect callers with relevant services such as One Stop Centres and authorities. The Mission Shakti portal describes the service as a 24x7 response; availability and implementation may vary by State/UT.', contactNumber: '181', websiteLink: 'https://missionshakti.wcd.gov.in/' },
  { title: 'Emergency Response Support System – 112', category: 'Helplines', description: '112 is India’s unified emergency response number. Use it for urgent police, fire, health or other emergency assistance. For immediate danger, call 112.', contactNumber: '112', websiteLink: 'https://112.gov.in/' },
  { title: 'Child Helpline – 1098', category: 'Helplines', description: '1098 is the Child Helpline for children needing care, protection or assistance. Refer to the Ministry of Women and Child Development and Mission Shakti portal for current service information.', contactNumber: '1098', websiteLink: 'https://www.wcd.gov.in/' },
  { title: 'National Cyber Crime Helpline – 1930', category: 'Helplines', description: '1930 is the national helpline for reporting cyber financial fraud. Use the official National Cyber Crime Reporting Portal for current reporting instructions and online complaint services.', contactNumber: '1930', websiteLink: 'https://cybercrime.gov.in/' },
  { title: 'NALSA Legal Aid Helpline – 15100', category: 'Helplines', description: '15100 is listed as the Legal Aid helpline on the Government of India Mission Shakti portal. Contact NALSA or the relevant State/District Legal Services Authority for current legal aid support and eligibility.', contactNumber: '15100', websiteLink: 'https://nalsa.gov.in/' },
  { title: 'Tele-MANAS – 14416', category: 'Helplines', description: 'Tele-MANAS is the Government of India tele-mental health support service. The Mission Shakti portal lists 14416 as the Tele-MANAS contact number. Check the official service portal for current information.', contactNumber: '14416', websiteLink: 'https://telemanas.mohfw.gov.in/' },

  // Support organizations and public services
  { title: 'One Stop Centres (OSC) – Integrated Support for Women', category: 'Support Organizations', description: 'Government One Stop Centres provide coordinated support to women affected by violence, including access to medical assistance, police facilitation, legal aid, temporary shelter and psycho-social counselling. Use the Mission Shakti portal to find official information and local service contacts.', websiteLink: 'https://missionshakti.wcd.gov.in/' },
  { title: 'National Commission for Women – Official Support and Information', category: 'Support Organizations', description: 'The National Commission for Women is a statutory body that works on matters concerning women’s rights and safeguards. Visit its official website for complaint mechanisms, publications and current contact details.', websiteLink: 'https://www.ncw.gov.in/' },
  { title: 'National Legal Services Authority (NALSA)', category: 'Support Organizations', description: 'NALSA and State/District Legal Services Authorities provide legal services to eligible people under the Legal Services Authorities Act. Use the official website to understand eligibility and locate the appropriate authority.', contactNumber: '15100', websiteLink: 'https://nalsa.gov.in/' },
  { title: 'Mission Shakti – Find Official Women Support Services', category: 'Support Organizations', description: 'The Mission Shakti portal provides information about One Stop Centres, Women Helpline, Shakti Sadan, Sakhi Niwas, Palna and other public support services. Use the portal to check current details and locate relevant services.', websiteLink: 'https://missionshakti.wcd.gov.in/' }
];

async function seed() {
  try {
    if (!process.env.MONGO_URI) throw new Error('Please create server/.env and set MONGO_URI.');
    await mongoose.connect(process.env.MONGO_URI);
    const email = (process.env.ADMIN_EMAIL || 'priyadharshinikuppusamy860@gmail.com').toLowerCase().trim();
    const plainPassword = process.env.ADMIN_PASSWORD || 'VayuniAdmin123!';
    const existing = await Admin.findOne({ email });
    if (!existing) {
      const password = await bcrypt.hash(plainPassword, 12);
      await Admin.create({ name: 'VAYUNI Admin', email, password, role: 'admin' });
      console.log(`Admin created for ${email}.`);
    } else if (process.env.ADMIN_EMAIL || process.env.ADMIN_PASSWORD) {
      const password = await bcrypt.hash(plainPassword, 12);
      await Admin.updateOne({ _id: existing._id }, { $set: { password } });
      console.log(`Admin credentials updated for ${email}.`);
    } else console.log('Admin already exists; unchanged.');

    // Replace only the starter seed set when the database is empty. Existing admin-managed data is preserved.
    if (await Resource.countDocuments() === 0) {
      await Resource.insertMany(starterResources);
      console.log('Starter resources inserted.');
    } else console.log('Resources already exist; unchanged.');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
seed();
