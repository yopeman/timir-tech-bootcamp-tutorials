// const response = await fetch('https://jsonplaceholder.typicode.com/todos/98')

// if (!response.ok) {
//     console.log('HTTP request error!')
// }

// const data = await response.json()

// console.log(data);





/*
GET, POST, PUT, PATCH, DELETE, OPTION
*/




const getReq = async (url) => {
    try {
        const response = await fetch(url, {
            method: 'GET'
        })
        return await response.json()
    } catch (error) {
        console.error(error)        
    }
}

const postReq = async (url, data) => {
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                body: JSON.stringify(data)
            }
        })
        return await response.json()
    } catch (error) {
        console.error(error)        
    }
}


const putReq = async (url, data) => {
    try {
        const response = await fetch(url, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                body: JSON.stringify(data)
            }
        })
        return await response.json()
    } catch (error) {
        console.error(error)        
    }
}


const patchReq = async (url, data) => {
    try {
        const response = await fetch(url, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                body: JSON.stringify(data)
            }
        })
        return await response.json()
    } catch (error) {
        console.error(error)        
    }
}

const deleteReq = async (url) => {
    try {
        const response = await fetch(url, {
            method: 'DELETE'
        })
        return response.ok
    } catch (error) {
        console.error(error)        
    }
}
