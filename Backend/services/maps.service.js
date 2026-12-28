const axios = require('axios');

module.exports.getAddressCoordinate = async (address) => {
    if (!address) throw new Error('Address is required');
    const apiKey = process.env.GOOGLE_MAPS_API;
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`;
    const response = await axios.get(url);
    const results = response.data.results;
    if (!results || results.length === 0) {
        throw new Error('Coordinates not found');
    }
    const location = results[0].geometry.location;
    return { ltd: location.lat, lng: location.lng };
}

module.exports.getDistanceAndTime = async (origin, destination) => {
    if (!origin || !destination) 
        throw new Error('Origin and Destination are required'); 

    const apiKey = process.env.GOOGLE_MAPS_API;

    const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(origin)}&destinations=${encodeURIComponent(destination)}&key=${apiKey}`;

    try {

        const response = await axios.get(url);
        if (response.data.status === 'OK') {

            if(response.data.rows[0].elements[0].status === 'ZERO_RESULTS') {
                throw new Error('No route could be found between the origin and destination');
            }

            return response.data.rows[0].elements[0];
        }else {
            throw new Error('Could not fetch distance and time');
        }

    }catch(error) {
        console.log(error);
        throw error;
    }
}

module.exports.getAutoCompleteSuggestions = async (input) => {
    if(!input){
        throw new Error('query is required');
    }

    const apiKey = process.env.GOOGLE_MAPS_API;
    const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(input)}&key=${apiKey}`;

    try{
        const response = await axios.get(url);
        if(response.data.status === 'OK'){
            return response.data.predictions;
    }else{
        throw new Error('Unable not fetch suggestions');
    }
    }catch(error){
        console.log(error);
        throw error;
    }
}