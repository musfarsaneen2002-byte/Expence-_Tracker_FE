import React, { useEffect, useState } from 'react'
import { app_url, project_token, user_id } from '../Config'
import { useContext } from 'react';
import { Context } from '../App'
import { useHistory, Redirect, Link } from 'react-router-dom'
import LoginPopup from '../Components/LoginPopup';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import JobComponent from '../Components/PackageComponent';
import HeadingDivider from '../Components/HeadingDivider';
import FunfactorArea from '../Components/FunfactorArea';
import AdverticementArea from '../Components/AdverticementArea';
import "../Assets/css/style.css"
import Badge from 'react-bootstrap/Badge';
import Slider from "react-slick";

// react slick css
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { getBudget, getHotels, getMainCategory, getMyCategory, getMyTransactions, getPackage, sampleRequest } from '../Functions/api_calls';
import Accordion from 'react-bootstrap/Accordion';
import "../Assets/css/style.css"
import ProgressBar from 'react-bootstrap/ProgressBar';

import Table from 'react-bootstrap/Table';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import AddExpenseModal from '../Components/AddExpenseModal';
import { getEndDateOfMonth, getStartDateOfMonth } from '../Functions/function';









function Body() {

    const default_filter = {
        // default date will be start of the month to end of the month
        date_from: getStartDateOfMonth(),
        date_to: getEndDateOfMonth(),
        main_category: '',
        category: ''
    }

    const [filter, setFilter] = useState(default_filter)
    
    const [modalShow, setModalShow] = React.useState(false);

    useEffect(() => {


        console.log("Token "+user_id)
        get_MainCategory()
        get_Category()
        get_Budget()
    }, [])

    useEffect(() => {
        getTransactions()
        get_Budget()
    }, [filter,modalShow])

    const { token, setToken, setAdminUser, } = useContext(Context)
    const history = useHistory();
    const dummyLogout = () => {
        localStorage.removeItem(project_token)
        setToken(null)
        history.push('/')
        document.location.reload()
    }
    
    const [transactions, setTransactions] = useState([])
    const [categories, setCategories] = useState([])
    const [main_categories, setMainCategories] = useState([])
    const [budget, setBudget] = useState([])
    

    const getTransactions = async (e) => {

        let params = `?user_id=${user_id}&date_from=${filter.date_from}&date_to=${filter.date_to}&main_category=${filter.main_category}&category=${filter.category}`

        // let user_id = 1//JSON.parse(localStorage.getItem(project_token)).token
        const response = await getMyTransactions(params);
        console.log(response)
        setTransactions(response)
    }

    const get_Budget = async (e) => {
        try{


            const response = await getBudget(user_id);
            console.log("get_Budget : ",response)
            setBudget(response)
        }
        catch(e){
            console.log(e)
        }
    }

    const get_MainCategory = async (e) => {
        try{
            const response = await getMainCategory();
            console.log("get_MainCategory : ",response)
            setMainCategories(response)
        }
        catch(e){
            console.log(e)
        }
        
    }

    const get_Category = async (e) => {
        try{
            const response = await getMyCategory();
            console.log("get_Category : ",response)
            setCategories(response)
        }
        catch(e){
            console.log(e)
        }
        
    }

    const onFilterChange = (e) => {
        setFilter({ ...filter, [e.target.name]: e.target.value })
    }

    const clearFilter = async (e) => {
        // first clear the filter after that get the transactions syncronously
        // clear the filter inline function
        setFilter(default_filter)

   }




    return (
        <div className='container'>
            <AddExpenseModal show={modalShow} onHide={() => setModalShow(false)}
                main_categories={main_categories}
                categories={categories}
            />
            <div className="header-card card">

                <h2>Your Transaction records</h2>
                
              
                <Button variant="primary" onClick={() => dummyLogout()}>
                    Logout
                </Button>


            </div>
            <div className='content card'>
                <div className="content-left card">
                    <h2>Transactions <Button variant="primary" onClick={() => setModalShow(true)}>
                    Add Expense
                </Button></h2>
                    
                    <div>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr className=''>
                                    <th className='xth-index'>
                                        <Form.Label htmlFor="inputPassword5">Date from</Form.Label>
                                        <Form.Control
                                            type="date"
                                            id="inputPassword5"
                                            aria-describedby="passwordHelpBlock"
                                            value={filter.date_from}
                                            name='date_from'
                                            onChange={onFilterChange}
                                        />

                                    </th>
                                    <th className='xth-index'>
                                        <Form.Label htmlFor="inputPassword5">Date to</Form.Label>
                                        <Form.Control
                                            type="date"
                                            id="inputPassword5"
                                            aria-describedby="passwordHelpBlock"
                                            value={filter.date_to}
                                            name='date_to'
                                            onChange={onFilterChange}
                                        />
                                    </th>
                                    <th className='xth-index'>
                                        Main Category
                                        <Form.Select aria-label="Default select example"
                                            name='main_category'
                                            value={filter.main_category}
                                            onChange={onFilterChange}
                                        >
                                            <option>Choose Main Category</option>
                                            {main_categories.map((item, index) => {
                                                return (
                                                    <option value={item.name}>{item.name}</option>
                                                )
                                            })}
                                        </Form.Select>

                                    </th>
                                    <th className='xth-index'>
                                        Your Category
                                        <Form.Select aria-label="Default select example"
                                            name='category'
                                            value={filter.category}
                                            onChange={onFilterChange}
                                        >
                                            <option>Choose Your Category</option>
                                            {categories.map((item, index) => {
                                                return (
                                                    <option value={item.name}>{item.name}</option>
                                                )
                                            })}
                                            
                                        </Form.Select>

                                    </th>
                                    <th className='xth-index'>
                                        <Button variant="primary" 
                                        onClick={getTransactions}
                                         >Search</Button>
                                        <Button variant="dark" 
                                        onClick={clearFilter}
                                         >Clear Filter</Button>

                                    </th>
                                </tr>
                            </thead>
                        </Table>

                    </div>
                    <div className="transaction-list">
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr className=''>
                                    <th className='th-index'>#</th>
                                    <th className='th-index'>Amount</th>
                                    <th className='th-index'>Category</th>
                                    <th className='th-index'>Main Category</th>
                                    <th className='th-index'>Date</th>
                                    <th className='th-index'>Desc</th>
                                </tr>
                            </thead>
                            <tbody>
                                {transactions.map((transaction, index) => {
                                    return (
                                        <tr key={index}>
                                            <td>{index + 1}</td>
                                            <td>{transaction.amount}</td>
                                            <td>{transaction.category}</td>
                                            <td>{transaction.main_category}</td>
                                            <td>{transaction.transaction_date}</td>
                                            <td>{transaction.description}</td>
                                        </tr>
                                    )
                                })}


                            </tbody>
                        </Table>

                    </div>
                </div>


                <div className="content-right card">
                    <h2>Your Budget Limits</h2>

                    {budget.map((item, index) => {

                        let user_bugdet = item.user_bugdet
                        let user_limit = parseFloat(item.limit_amount)
                        let percent = (user_bugdet / user_limit) * 100
                        let is_exceed = user_bugdet > user_limit

                        let color = "info"

                        if(percent>100){
                            color = "danger"
                        }
                        else if(percent>70){
                            color = "warning"
                        }
                        else if(percent>30){
                            color = "success"
                        }
                        else{
                            color = "info"
                        }

                        return (
                            <div className='categories'>
                                <label  >
                                {is_exceed&&<><Badge  bg="danger">Exceeded</Badge> &nbsp; </>}
                               
                                {item.title} - {item.limit_amount} / {item.frequency}  
                                
                                </label>
                                <ProgressBar className='progress' now={percent?percent:0} 
                                
                                variant={color}
                                label={`${item.user_bugdet} / ${item.limit_amount}`} />
                            </div>
                        )
                    })}
                    


                </div>

            </div>
        </div>
    )
}



function Home() {

    return (
        <div>
            {/*Main Wrapper Start*/}
            <div className="as-mainwrapper">
                {/*Bg White Start*/}
                <div className="bg-white">
                    {/* <div>Home</div>
                    <button onClick={dummyLogout}>unset</button> */}
                    {/* <Header /> */}

                    {/* Body part here */}
                    <Body />
                    {/* Body part End Here */}


                    {/* <Footer /> */}


                </div>
                {/*End of Bg White*/}
            </div>
            {/*End of Main Wrapper Area*/}

            {/* <LoginPopup /> */}



        </div>

    )
}

export default Home