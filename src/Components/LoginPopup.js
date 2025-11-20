import React from 'react'

function LoginPopup() {


    return (




        <div id="quickview-login">
            {/* Modal */}
            <div className="modal fade" id="productModal" tabIndex={-1} role="dialog">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="modal-header">
                            <button type="button" className="close" data-dismiss="modal" aria-label="Close"><span aria-hidden="true"><i className="zmdi zmdi-close" /></span></button>
                        </div>
                        <div className="modal-body">
                            <div className="form-pop-up-content ptb-60 pl-60 pr-60">
                                <div className="area-title text-center mb-43">
                                    <h2 className="pt-7 pb-7 pl-40 pr-40">Login</h2>
                                </div>
                                <form method="post" action="#">
                                    <div className="form-box">
                                        <input type="text" name="username" placeholder="User Name" className="mb-14" />
                                        <input type="password" name="pass" placeholder="Password" />
                                    </div>
                                    <div className="fix ptb-30">
                                        <span className="remember pull-left"><input className="p-0 pull-left" type="checkbox" />Remember Me</span>
                                        <span className="pull-right"><a href="#">Forget Password?</a></span>
                                    </div>
                                    <div className="text-center">
                                        <button type="submit" className="text-uppercase">LOGIN</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default LoginPopup