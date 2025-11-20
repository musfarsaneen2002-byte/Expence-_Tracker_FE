import React from 'react'
import Modal from 'react-bootstrap/Modal';

import Table from 'react-bootstrap/Table';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import AlertDismissible from './AlertDismissible';
import { ShowSuccessMessage } from '../Functions/function';
import { addTransactions } from '../Functions/api_calls';
import { user_id } from '../Config';

function AddExpenseModal(props) {


    const [state, setState] = React.useState({
        show: false,
        calc_input: '',
        transaction_date: '',

        id: '',
        title: '',
        description: '',
        main_category: '',
        category: '',
        credit_amount: '',
        debit_amount: '',
        amount: '',
        created_by: '',
        modified_by: '',
    })

    const handleChange = (e) => {
        setState({
            ...state,
            [e.target.name]: e.target.value
        })
    }

    const clear_calc = () => {
        setState({
            ...state,
            calc_input: ''
        })
    }

    const calculate_formula = () => {
        try {
            setState({
                ...state,
                calc_input: eval(state.calc_input)
            })
            return eval(state.calc_input)
        } catch (error) {

            alert('Syntax Error in formula : ' + error)
        }

    }

    const insert_amount = () => {
        let res = calculate_formula()
        setState({
            ...state,
            amount: res
        })
    }

    const clear_form = () => {
        setState({
            ...state,
            amount: '',
            transaction_date: '',
            main_category: '',
            category: '',
            description: ''
        })
    }

    const submit = () => {
        // todo need to connect API
        onSubmit()
        alert('Data saved successfully')
        clear_form()
    }

    const submit_and_close = () => {
        // todo need to connect API
        onSubmit()
        alert('Data saved successfully')
        clear_form()
        props.onHide()
    }


    const onSubmit = async (e) => {

        console.log(state)

        let data = {
            "id": state.id,
            "title": "test",
            "description": state.description,
            "main_category": state.main_category,
            "credit_amount": state.credit_amount,
            "debit_amount": state.debit_amount,
            "amount": state.amount,
            "created_by": user_id,
            "modified_by": user_id
        }

        console.log(data)

        // return
        // add the data to the database, path is /user/

        const response = await addTransactions(data);

        if (response.status) {
            console.log("Response", response)
        }
        else {
            alert("Transaction failed")
            console.log("Response", response)
        }


    }







    return (
        <Modal
            {...props}
            size="xl"
            aria-labelledby="contained-modal-title-vcenter"
            centered
        >
            <Modal.Header closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                    Add/Edit Transaction

                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {/* <AlertDismissible variant='danger' message='Syntax Error in formula' /> */}
                <div>

                    <Table striped bordered hover responsive>
                        <thead>
                            <tr className=''>
                                <th className='xth-index'>
                                    <Form.Label htmlFor="inputAmount">Formula ( 1+2*3+(3-2)*5)=12</Form.Label>
                                    <Form.Control
                                        type="input"
                                        id="inputAmount"
                                        name='calc_input'
                                        value={state.calc_input}
                                        onChange={handleChange}
                                    />
                                </th>
                                <th className='xth-index button-group d-flex justify-content-around'>
                                    <Button variant="danger" onClick={clear_calc}>Clear</Button>
                                    <Button variant="success" onClick={calculate_formula}>Calculate</Button>
                                    <Button onClick={insert_amount}>Calculate and insert</Button>
                                </th>
                            </tr>
                        </thead>
                    </Table>

                </div>

                <Table striped bordered hover responsive>
                    <thead>
                        <tr className=''>
                            <th className='xth-index'>
                                <Form.Label htmlFor="inputAmount">Amount</Form.Label>
                                <Form.Control
                                    type="input"
                                    id="inputAmount"
                                    name='amount'
                                    value={state.amount}
                                    onChange={handleChange}
                                />

                            </th>
                            <th className='xth-index'>
                                <Form.Label htmlFor="inputPassword5">transaction_date</Form.Label>
                                <Form.Control
                                    type="date"
                                    id="inputPassword5"
                                    aria-describedby="passwordHelpBlock"
                                    name='transaction_date'
                                    value={state.transaction_date}
                                    onChange={handleChange}
                                />

                            </th>

                            <th className='xth-index'>
                                Main main_category
                                <Form.Select aria-label="Default select example"
                                    name='main_category'
                                    value={state.main_category}
                                    onChange={handleChange}

                                >
                                    <option>Select Main Category</option>
                                    {props.main_categories.map((item, index) => {
                                        return <option key={index} value={item.name}>{item.name}</option>
                                    })}
                                    
                                </Form.Select>

                            </th>
                            <th className='xth-index'>
                                Your main_category
                                <Form.Select aria-label="Default select example"
                                    name='category'
                                    value={state.category}
                                    onChange={handleChange}
                                >
                                    <option>Select Your Category</option>
                                    {props.categories.map((item, index) => {
                                        return <option key={index} value={item.name}>{item.name}</option>
                                    })}
                                    
                                </Form.Select>

                            </th>


                        </tr>

                        <tr>
                            <th className='xth-index' colSpan={4}>
                                <Form.Label>Description</Form.Label>
                                <Form.Control as="textarea" rows={3}
                                    name='description'
                                    value={state.description}
                                    onChange={handleChange}
                                />
                            </th>

                        </tr>
                    </thead>
                </Table>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="danger" onClick={clear_form}>Clear</Button>
                <Button variant="dark" onClick={props.onHide}>Close</Button>
                <Button variant="success" onClick={submit}>Save and add next</Button>
                <Button onClick={submit_and_close}>Save and close</Button>
            </Modal.Footer>
        </Modal>
    );
}


export default AddExpenseModal