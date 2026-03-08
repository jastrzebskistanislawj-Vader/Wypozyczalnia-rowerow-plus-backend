const express = require('express')
const router = express.Router()
const createError = require('http-errors')
const Bike = require('../models/Bike')
const Rents = require('../models/Rents')
const { json } = require('express')
const { paramMiddleware } = require('../helpers/role_helper')
const { route } = require('./Auth.route')

router.post('/add',paramMiddleware('admin'), (req,res)=>{
        const newBike = new Bike(req.body.bike)
        newBike.save(err => {
            if(err){
                return res.status(400).json({
                    title: 'error',
                    error: 'Register code in use'
                });
            }
            return res.status(200).json({
                title: 'Bike added'
            })
        })
});

router.post('/seed', paramMiddleware('admin'), async (req,res) => {
    try {
        const { seedAll } = require('../helpers/seed_data');
        const result = await seedAll();
        return res.status(200).json({
            title: 'Success',
            message: result.message,
            result: result.result
        });
    } catch (error) {
        return res.status(400).json({
            title: 'Error',
            message: error.message
        });
    }
});


router.get('/All',(req,res ) =>{
    if(req.user.admin == true){
        Bike.find((err,bike) => {
            if(err) return console.log(err);
            return res.status(200).json({
                title: 'user grabbed',
                bike
            })
        })
    }else{
        Bike.find({status: { $ne: 'Rented' }},(err,bike) => {
        if(err) return console.log(err);
        return res.status(200).json({
            title: 'user grabbed',
            bike
            })
        })
    }
})


router.post('/remove',paramMiddleware('admin'),(req,res ) =>{
        Rents.find({bikeId: req.body.id, dateEnd: null},(err,rents) => {
            if(rents.length >= 1){
                return res.status(200).json({
                    title: 'Error',
                    mes: 'err',
                })
            } 
            
            Rents.remove({bikeId: req.body.id},(err,bike) => {
                if(err) return console.log(err)
            })

            Bike.remove({_id: req.body.id},(err,bike) => {
                if(err) return console.log(err);

                Bike.find((err,bike) => {
                    if(err) return console.log(err);
                    return res.status(200).json({
                        title: 'Bike grabbed',
                        mes: 'ok',
                        bike
                    })
                })
            })
        })
})


router.post('/rent',paramMiddleware('user'),(req,res ) =>{
        
    Bike.find({_id: req.body.id},(err,bike) => {
        bike = bike[0];
        if(err) return console.log(err);
        else if (bike.status === 'Rented' || bike.status === 'Repair') return res.status(200).json({
            title: 'Bike already in use',
            mes: 'err'
        })
        const newRent = new Rents({
            userId: req.user._id,
            bikeId: req.body.id,
            dateStart: new Date(Date.now()),
            dateEnd: null
        })

        newRent.save(err => {
            if(err){
                return res.status(400).json({
                    title: 'error',
                    mes: 'Something go wrong'
                });
            }

            Bike.findOneAndUpdate({_id: req.body.id},{status: 'Rented'},(err,bike) => {
                if(err) return console.log(err);
                Bike.find({status: { $ne: 'Rented' }},(err,bike) => {
                    if(err) return console.log(err);
                    return res.status(200).json({
                        title: 'You rented a bike',
                        mes: 'ok',
                        bike
                        })
                    })
            })
            
        })
        
    })
})


router.post('/rents',paramMiddleware('admin'),(req,res ) =>{
    Rents.find().populate('userId').populate('bikeId').exec(function(err, rents) {
        if(err) return res.status(400).json({
            title: 'something goes wrong'
        })
        return res.status(200).json({
            title: 'Rents objects',
            rents
        })
    });
})


router.get('/myBikes',paramMiddleware('user'),(req,res ) =>{
    Rents.find({userId: req.user._id, dateEnd: null}).populate('bikeId').exec(function(err, rents) {
        if(err) return res.status(400).json({
            title: 'something goes wrong'
        })
 
        let bikes = [];
        for (let i = 0; i < rents.length; i++) {
            bikes.push(rents[i].bikeId);
        }

        return res.status(200).json({
            title: 'Rents objects',
            bikes
        })
    });
})

router.post('/returnBike',(req,res ) =>{
    Rents.findOne({bikeId: req.body.id , dateEnd: null},(err, rents) => {
        
        if(err) return res.status(400).json({
            title: 'something goes wrong1'
        })

        Rents.findOneAndUpdate({_id: rents._id},{dateEnd: Date(Date.now())},(err,rwnts2) => {
            if(err) return res.status(400).json({
                title: 'something goes wrong2'
            })
            Bike.findOneAndUpdate({_id: req.body.id},{status: 'Ready to rent'},(err,bike) => {
                if(err) return res.status(400).json({
                    title: 'something goes wrong3'
                })
                return res.status(200).json({
                    title: 'Rents objects',
                    rents
                })
            })
        })
    });
})


router.post('/updateBike',(req,res ) =>{
    const newBike = new Bike(req.body.bike)
    Rents.find({bikeId: req.body.id, dateEnd: null},(err,rents) => {
        if(rents.length >= 1){
            return res.status(200).json({
                title: 'Error',
                mes: 'This bike is in use',
            })
        } 
        Bike.findOneAndUpdate({code: newBike.code},
            {code: newBike.code , name: newBike.name , type: newBike.type , model: newBike.model , status: newBike.status , info: newBike.info},(err,bike) => {
            if(err) return res.status(400).json({
                
                title: 'something goes wrong with update',
                mes: 'somethings go wrong with update'
            })
            return res.status(200).json({
                title: 'Rents objects',
                mes: 'ok',
            })
        });
    })
})




module.exports = router