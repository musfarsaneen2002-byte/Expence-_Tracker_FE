import { useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';

function AlertDismissible(props) {

    const variant_choices = ['primary' , 'secondary' , 'success' , 'danger' , 'warning' , 'info' , 'dark' , 'light']

    const [show, setShow] = useState(props.show ? props.show : false);

    return (
        <>
            <Alert show={show} variant={`${
                props.variant ? props.variant : variant_choices[Math.floor(Math.random() * variant_choices.length)]
             }`}>
                <Alert.Heading>My Alert</Alert.Heading>
                <p>
                    Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget
                    lacinia odio sem nec elit. Cras mattis consectetur purus sit amet
                    fermentum.
                </p>
                <hr />
                <div className="d-flex justify-content-end">
                    <Button onClick={() => setShow(false)} variant="outline-success">
                        Close me
                    </Button>
                </div>
            </Alert>

            {!show && <Button onClick={() => setShow(true)}>Show Alert</Button>}
        </>
    );
}

export default AlertDismissible;