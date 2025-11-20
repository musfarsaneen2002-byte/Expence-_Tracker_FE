import axios from 'axios';
import { host, protocol } from '../Config';

let url = protocol + host

export const getDatafromAPI = async (config) => {
    let response = await axios.request(config)
        .then((response) => {
            console.log("API Response for : ", config.url, " is : ", response.data)
            return response.data.results ? response.data.results : response.data
        })
        .catch((error) => {
            console.log(error);
            console.log("Error Response for : ", config.url, " is : ", error)
            return []
        });
    return response
}

export const getPackage = async (params) => {

    let config = {
        method: 'get',
        url: url + '/package/' + params,
        headers: {
            'content-type': 'application/json'
        },
        data: {}
    };
    return await getDatafromAPI(config)
}

export const getHotels = async (params) => {
    let config = {
        method: 'get',
        url: url + '/hotel/' + params,
        headers: {
            'content-type': 'application/json'
        },
        data: {}
    };
    console.log("Config", config)
    return await getDatafromAPI(config)
}



export const getPackageType = async (params) => {
    let config = {
        method: 'get',
        url: url + '/package/type/' + params,
        headers: {
            'content-type': 'application/json'
        },
        data: {}
    };
    console.log("Config", config)
    return await getDatafromAPI(config)
}

export const getHotelsType = async (params) => {
    let config = {
        method: 'get',
        url: url + '/hotel/type' + params,
        headers: {
            'content-type': 'application/json'
        },
        data: {}
    };
    console.log("Config", config)
    return await getDatafromAPI(config)
}

export const getLocation = async (params) => {
    let config = {
        method: 'get',
        url: url + '/location/' + params,
        headers: {
            'content-type': 'application/json'
        },
        data: {}
    };
    console.log("Config", config)
    return await getDatafromAPI(config)
}

export const postBooking = async (params) => {
    let config = {
        method: 'post',
        url: url + '/booking/',
        headers: {
            'content-type': 'application/json'
        },
        data: params
    }
    console.log("Config", config)
    return await getDatafromAPI(config)
}

export const registerUser = async (params) => {
    let config = {
        method: 'post',
        url: url + '/user/',
        headers: {
            'content-type': 'application/json'
        },
        data: params
    }
    console.log("Config", config)
    return await getDatafromAPI(config)
}

export const getUser = async (params) => {
    let config = {
        method: 'get',
        url: url + '/user/' + params,
        headers: {
            'content-type': 'application/json'
        },
        data: {}
    }
    console.log("Config", config)
    return await getDatafromAPI(config)
}

export const getBooking = async (params) => {
    let config = {
        method: 'get',
        url: url + '/booking/' + params,
        headers: {
            'content-type': 'application/json'
        },
        data: {}
    }
    console.log("Config", config)
    return await getDatafromAPI(config)
}

export const getMyTransactions = async (params) => {
    let config = {
        method: 'get',
        url: url + '/transaction/'+params,
        headers: {
            'content-type': 'application/json'
        },
        data: params
    }
    console.log("Config", config)
    return await getDatafromAPI(config)
}
export const addTransactions = async (params) => {
    let config = {
        method: 'post',
        url: url + '/transaction/',
        headers: {
            'content-type': 'application/json'
        },
        data: params
    }
    console.log("Config", config)
    return await getDatafromAPI(config)
}


export const getMyCategory = async (params) => {
    let config = {
        method: 'get',
        url: url + '/my-category/'+"?user_id="+params,
        headers: {
            'content-type': 'application/json'
        },
        data: params
    }
    console.log("Config", config)
    return await getDatafromAPI(config)
}

export const getMainCategory = async (params) => {
    let config = {
        method: 'get',
        url: url + '/category/?pagination=0',
        headers: {
            'content-type': 'application/json'
        },
        data: params
    }
    console.log("Config", config)
    return await getDatafromAPI(config)
}

export const getBudget = async (params) => {
    let config = {
        method: 'get',
        url: url + '/budget/?pagination=0&user_id='+params,
        headers: {
            'content-type': 'application/json'
        },
        data: params
    }
    console.log("Config", config)
    return await getDatafromAPI(config)
}

