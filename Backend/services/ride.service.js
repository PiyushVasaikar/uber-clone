const rideModel = require('../models/ride.model');
const mapService = require('./maps.service');
const crypto = require('crypto');

async function getFare(pickup, destination) {
    
    if (!pickup || !destination) {
        throw new Error('Pickup and destination are required ');
    }

    const distanceTime = await mapService.getDistanceAndTime(pickup, destination);

    const { distance, duration } = distanceTime;

    // Example fare calculation logic (values can be adjusted as needed)
    const baseFares = {
        auto: 30,
        car: 50,
        motorcycle: 20
    };
    const perKmRates = {
        auto: 10,
        car: 15,
        motorcycle: 8
    };
    const perMinRates = {
        auto: 2,
        car: 3,
        motorcycle: 1.5
    };


    console.log(distanceTime); 

    const fares = {
        auto: baseFares.auto + ((distanceTime.distance.value /1000) * perKmRates.auto)+ ((distanceTime.duration.value /60) * perMinRates.auto),
        car: baseFares.car + ((distanceTime.distance.value/1000) * perKmRates.car) + ((distanceTime.duration.value /60) * perMinRates.car),
        motorcycle: baseFares.motorcycle + ((distanceTime.distance.value /1000) * perKmRates.motorcycle)+ ((distanceTime.duration.value /60) * perMinRates.motorcycle)
    };

    return fares;

}

module.exports.getFare = getFare;

function getOtp(num){
    const getOtp = (num) => {
        if (!num || num < 1) throw new Error('Number of digits must be at least 1');
        const max = 10 ** num;
        const otp = crypto.randomInt(0, max).toString().padStart(num, '0');
        return otp;
    };
}

module.exports.createRide = async ({
    user, pickup, destination, vehicleType
 }) => {
    if (!user || !pickup || !destination || !vehicleType) {
        throw new Error('All fields are required');
    }

    const fares = await getFare(pickup, destination);

    console.log(fares);

    const ride = rideModel.create({
        user,
        pickup,
        destination,
        otp: getOtp(6),
        fare: fares[vehicleType]
    })
    
    return ride;
 }

