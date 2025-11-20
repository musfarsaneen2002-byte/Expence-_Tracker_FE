
import { Slide, toast } from "react-toastify"
import { ToastContainer } from 'react-toastify'
import { project_token } from "../Config"

export const Toast = () => {
    return (
        <div>
            <ToastContainer
                position="top-center"
                autoClose={5000}
                hideProgressBar={true}
                newestOnTop={true}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
        </div>
    )
}

export const ShowSuccessMessage = (message) => {
    toast.success(message, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: 'colored',
        transition: Slide,
        progress: false,
    });
}

export const ShowFailedMessage = (message) => {
    toast.error(message, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: 'colored',
        transition: Slide,
        progress: false,
    });
}



export const getStartDateOfMonth = () => {
    let today = new Date();
    let year = today.getFullYear();
    let month = today.getMonth() + 1; // Adding 1 because getMonth() returns zero-based month index
    let startDate = year + '-' + (month < 10 ? '0' : '') + month + '-01';
    return startDate;
}

export const getEndDateOfMonth = () => {
    let today = new Date();
    let year = today.getFullYear();
    let month = today.getMonth() + 1; // Adding 1 because getMonth() returns zero-based month index
    let day = new Date(year, month, 0).getDate();
    let endDate = year + '-' + (month < 10 ? '0' : '') + month + '-' + day;
    return endDate;
}

