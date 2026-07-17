import axios from "axios";

export default class ApiService{
    
    //take the base url:
    static base="http://localhost:4040";

    static getHeader(){
        //get the token:
        const token=localStorage.getItem("token");

        if (!token) {
        return {
            "Content-Type": "application/json"
        };
    }
        return {
            Authorization: `Bearer ${token}`,
            "Content-Type" : "application/json"
        };
    }

                //Authentication:
    //Register :
    static async registerUser(registerData){
           const response=await axios.post(`${this.base}/auth/register`,registerData);
           return response.data;
    }
    //Login:
    static async loginUser(loginData){
        const response=await axios.post(`${this.base}/auth/login`, loginData);
        return response.data;
    }

    /***USERS */


    /* to get  user profile */
    static async getAllUsers() {
        const response = await axios.get(`${this.base}/users/all`, {
            headers: this.getHeader()
        })
        return response.data
    }

    static async getUserProfile() {
        const response = await axios.get(`${this.base}/users/get-logged-in-profile-info`, {
            headers: this.getHeader()
        })
        return response.data
    }


    /* to get a single user */
    static async getUser(userId) {
        const response = await axios.get(`${this.base}/users/get-by-id/${userId}`, {
            headers: this.getHeader()
        })
        return response.data
    }

    /* To get user bookings by user id */
    static async getUserBookings(userId) {
        const response = await axios.get(`${this.base}/users/get-user-bookings/${userId}`, {
            headers: this.getHeader()
        })
        return response.data
    }


    /* Is to delete a user */
    static async deleteUser(userId) {
        const response = await axios.delete(`${this.base}/users/delete/${userId}`, {
            headers: this.getHeader()
        })
        return response.data
    }

    /**ROOM */
    /* adds a new room room to database */
    static async addRoom(formData) {
        const result = await axios.post(`${this.base}/rooms/add`, formData, {
            headers: {
                ...this.getHeader(),
                'Content-Type': 'multipart/form-data'
            }
        });
        return result.data;
    }

    /* gets all availavle rooms */
    static async getAllAvailableRooms() {
        const result = await axios.get(`${this.base}/rooms/all-available-rooms`)
        return result.data
    }


    /* gets all availavle by dates rooms from database with a given date and a room type */
    static async getAvailableRoomsByDateAndType(checkIn, checkOut, roomType) {
        const result = await axios.get(
            `${this.base}/rooms/available-rooms-by-date-and-type?checkIn=${checkIn}
		&checkOut=${checkOut}&roomType=${roomType}`
        )
        return result.data
    }

    /*  gets all room types from database */
    static async getRoomTypes() {
        const response = await axios.get(`${this.base}/rooms/types`)
        return response.data
    }
    /* This  gets all rooms from the database */
    static async getAllRooms() {
        const result = await axios.get(`${this.base}/rooms/all`)
        return result.data
    }
    /*  funcction gets a room by  id */
    static async getRoomById(roomId) {
        const result = await axios.get(`${this.base}/rooms/room-by-id/${roomId}`)
        return result.data
    }

    /* deletes a room by  Id */
    static async deleteRoom(roomId) {
        const result = await axios.delete(`${this.base}/rooms/delete/${roomId}`, {
            headers: this.getHeader()
        })
        return result.data
    }

    /* Tupdates a room */
    static async updateRoom(roomId, formData) {
        const result = await axios.put(`${this.base}/rooms/update/${roomId}`, formData, {
            headers: {
                ...this.getHeader(),
                'Content-Type': 'multipart/form-data'
            }
        });
        return result.data;
    }


    /**BOOKING */
    /* saves a new booking to database */
    static async bookRoom(roomId, userId, booking) {

        console.log("USER ID IS: " + userId)

        const response = await axios.post(`${this.base}/bookings/book-room/${roomId}/${userId}`, booking, {
            headers: this.getHeader()
        })
        return response.data
    }

    /* gets alll bokings from database */
    static async getAllBookings() {
        const result = await axios.get(`${this.base}/bookings/all`, {
            headers: this.getHeader()
        })
        return result.data
    }

    /* get booking by confirmation code */
    static async getBookingByConfirmationCode(bookingCode) {
        const result = await axios.get(`${this.base}/bookings/get-by-confirmation-code/${bookingCode}`)
        return result.data
    }

    /* to cancel user booking */
    static async cancelBooking(bookingId) {
        const result = await axios.delete(`${this.base}/bookings/cancel/${bookingId}`, {
            headers: this.getHeader()
        })
        return result.data
    }


    /**AUTHENTICATION CHECKER */
    static logout() {
        localStorage.removeItem('token')
        localStorage.removeItem('role')
    }

    static isAuthenticated() {
        const token = localStorage.getItem('token')
        return !!token
    }

    static isAdmin() {
        const role = localStorage.getItem('role')
        return role === 'ADMIN'
    }

    static isUser() {
        const role = localStorage.getItem('role')
        return role === 'USER'
    }
}

