const Bike = require('../models/Bike');
const User = require('../models/User');
const Rents = require('../models/Rents');
const Message = require('../models/Message');

const seedBikes = async () => {
    try {
        const bikesData = [
            // Rowery Górskie
            {
                code: 'BIKE001',
                name: 'Mountain King Pro',
                type: 'Górski',
                model: 'MK-2024-01',
                status: 'Ready to rent',
                info: 'Rower górski premium z aluminiową ramą 21 biegów'
            },
            {
                code: 'BIKE002',
                name: 'Rocky XL',
                type: 'Górski',
                model: 'RX-2024-02',
                status: 'Ready to rent',
                info: 'Solidny rower górski 18 biegów, idealne na ścieżki'
            },
            {
                code: 'BIKE003',
                name: 'Trail Blazer',
                type: 'Górski',
                model: 'TB-2024-03',
                status: 'Ready to rent',
                info: 'Lekki rower terenowy do pokonywania trudnych tras'
            },

            // Rowery Szosowe
            {
                code: 'BIKE004',
                name: 'Speed Demon',
                type: 'Szosowy',
                model: 'SD-2024-04',
                status: 'Ready to rent',
                info: 'Szybki rower szosowy z oponiami 28", idealne do długich tras'
            },
            {
                code: 'BIKE005',
                name: 'Urban Runner',
                type: 'Szosowy',
                model: 'UR-2024-05',
                status: 'Ready to rent',
                info: 'Lekki i zwinny rower szosowy do miasta'
            },

            // Rowery Hybrydowe
            {
                code: 'BIKE006',
                name: 'City Cruiser',
                type: 'Hybrydowy',
                model: 'CC-2024-06',
                status: 'Ready to rent',
                info: 'Uniwersalny rower hybrydowy do jazdy po mieście i terenach'
            },
            {
                code: 'BIKE007',
                name: 'Comfort Ride',
                type: 'Hybrydowy',
                model: 'CR-2024-07',
                status: 'Ready to rent',
                info: 'Wygodny rower hybrydowy z miękkim siodłem'
            },

            // Rowery Dziecięce
            {
                code: 'BIKE008',
                name: 'Junior Explorer',
                type: 'Dziecięcy',
                model: 'JE-2024-08',
                status: 'Ready to rent',
                info: 'Bezpieczny rower dla dzieci od 6 lat'
            },
            {
                code: 'BIKE009',
                name: 'Roller Kid',
                type: 'Dziecięcy',
                model: 'RK-2024-09',
                status: 'Ready to rent',
                info: 'Małenki rower dla najmłodszych, 12 cali'
            },

            // Rowery Elektryczne
            {
                code: 'BIKE010',
                name: 'E-Power Max',
                type: 'Elektryczny',
                model: 'EPM-2024-10',
                status: 'Ready to rent',
                info: 'Rower elektryczny z baterią 500Wh, zasięg do 80km'
            },
            {
                code: 'BIKE011',
                name: 'E-Commute Pro',
                type: 'Elektryczny',
                model: 'ECP-2024-11',
                status: 'Ready to rent',
                info: 'Kompaktowy rower elektryczny idealne do dojazdów'
            },

            // Rowery BMX
            {
                code: 'BIKE012',
                name: 'Stunt Master',
                type: 'BMX',
                model: 'SM-2024-12',
                status: 'Ready to rent',
                info: 'Rower BMX do tricków i skoków'
            },

            // Rowery Gravel
            {
                code: 'BIKE013',
                name: 'Gravel Beast',
                type: 'Gravel',
                model: 'GB-2024-13',
                status: 'Ready to rent',
                info: 'Wszechstronny rower gravel do mieszanych terenu'
            },
            {
                code: 'BIKE014',
                name: 'Adventure Seeker',
                type: 'Gravel',
                model: 'AS-2024-14',
                status: 'Repair',
                info: 'Rower gravel na przygody, obecnie w serwisie'
            },

            // Dodatكowe rowery
            {
                code: 'BIKE015',
                name: 'Retro Classic',
                type: 'Vintage',
                model: 'RC-2024-15',
                status: 'Ready to rent',
                info: 'Klasyczny rower vintage z koszykiem'
            },
        ];

        // Generate many more sample bikes programmatically (idempotent)
        const templates = [
            { type: 'Górski', modelPrefix: 'MK' },
            { type: 'Szosowy', modelPrefix: 'SD' },
            { type: 'Hybrydowy', modelPrefix: 'HY' },
            { type: 'Dziecięcy', modelPrefix: 'CH' },
            { type: 'Elektryczny', modelPrefix: 'EL' },
            { type: 'BMX', modelPrefix: 'BX' },
            { type: 'Gravel', modelPrefix: 'GV' },
            { type: 'Vintage', modelPrefix: 'VC' }
        ];

        const totalTarget = 100; // total sample bikes desired
        for (let i = 16; i <= totalTarget; i++) {
            const code = 'BIKE' + String(i).padStart(3, '0');
            const tpl = templates[i % templates.length];
            bikesData.push({
                code,
                name: `${tpl.type} Model ${i}`,
                type: tpl.type,
                model: `${tpl.modelPrefix}-2024-${String(i).padStart(2, '0')}`,
                status: i % 10 === 0 ? 'Repair' : 'Ready to rent',
                info: `Auto-generated sample bike #${i}`
            });
        }

        const results = [];
        for (const b of bikesData) {
            const doc = await Bike.findOneAndUpdate({ code: b.code }, { $setOnInsert: b }, { upsert: true, new: true });
            results.push(doc);
        }
        console.log(`Upserted ${results.length} bikes into DB`);
        return {
            message: `Successfully upserted ${results.length} bikes`,
            bikes: results
        };
    } catch (error) {
        console.error('Błąd przy załadowaniu danych:', error.message);
        throw error;
    }
};

const seedUsers = async () => {
    try {
        const usersData = [
            { fname: 'Admin', lname: 'User', email: 'admin@example.com', password: 'admin', admin: true },
            { fname: 'Normal', lname: 'User', email: 'user@example.com', password: 'user', admin: false }
        ];

        // add many generated users
        const extraUsers = 20;
        for (let i = 1; i <= extraUsers; i++) {
            usersData.push({ fname: `User${i}`, lname: 'Sample', email: `user${i}@example.com`, password: 'password', admin: false });
        }

        const created = [];
        for (const u of usersData) {
            let user = await User.findOne({ email: u.email });
            if (!user) {
                user = new User(u);
                await user.save();
            }
            created.push(user);
        }

        console.log(`Upserted ${created.length} users into DB`);
        return { message: `Upserted ${created.length} users`, users: created };
    } catch (error) {
        console.error('Error seeding users:', error.message);
        throw error;
    }
};

const seedMessages = async () => {
    try {
        // generate many sample messages
        const messagesData = [];
        for (let i = 1; i <= 50; i++) {
            messagesData.push({
                firstName: `Client${i}`,
                lastName: 'Sample',
                customerEmail: `client${i}@example.com`,
                shopEmail: 'shop@example.com',
                subject: `Question ${i}`,
                message: `Automated sample message number ${i}`
            });
        }

        const inserted = await Message.insertMany(messagesData);
        console.log(`Inserted ${inserted.length} messages into DB`);
        return { message: `Inserted ${inserted.length} messages`, messages: inserted };
    } catch (error) {
        console.error('Error seeding messages:', error.message);
        throw error;
    }
};

const seedRents = async () => {
    try {
        // Need at least some users and bikes
        const users = await User.find();
        const bikes = await Bike.find();
        if (users.length === 0 || bikes.length === 0) {
            console.log('Insufficient users or bikes to create rents');
            return { message: 'Insufficient users or bikes', rents: [] };
        }

        const rentsToCreate = [];
        // Create up to 20 sample rents where bike is not currently rented
        let createdCount = 0;
        for (const bike of bikes) {
            if (createdCount >= 20) break;
            const active = await Rents.findOne({ bikeId: bike._id, dateEnd: null });
            if (active) continue;
            const user = users[(createdCount + 1) % users.length];
            rentsToCreate.push({ userId: user._id, bikeId: bike._id, dateStart: new Date(Date.now() - (createdCount + 1) * 3600 * 1000), dateEnd: null });
            createdCount++;
        }

        let inserted = [];
        if (rentsToCreate.length) {
            inserted = await Rents.insertMany(rentsToCreate);
            // mark those bikes as Rented
            for (const r of inserted) {
                await Bike.findByIdAndUpdate(r.bikeId, { status: 'Rented' });
            }
        }

        console.log(`Inserted ${inserted.length} rents into DB`);
        return { message: `Inserted ${inserted.length} rents`, rents: inserted };
    } catch (error) {
        console.error('Error seeding rents:', error.message);
        throw error;
    }
};

const seedAll = async () => {
    const result = {};
    const bikesRes = await seedBikes();
    result.bikes = bikesRes.bikes || [];
    const usersRes = await seedUsers();
    result.users = usersRes.users || [];
    const messagesRes = await seedMessages();
    result.messages = messagesRes.messages || [];
    const rentsRes = await seedRents();
    result.rents = rentsRes.rents || [];
    return { message: 'Seed completed', result };
};

module.exports = { seedBikes, seedUsers, seedMessages, seedRents, seedAll };
