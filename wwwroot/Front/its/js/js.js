$(document).ready(function() {

    // user singin 
    var baseurl = $('#txtBURL').val();




    $('#frmContact').validate({

        errorPlacement: function(error, element) {
            error.insertAfter(element.parent());
        },

        rules: {
            txtName: {
                minlength: 2,
                required: true
            },
            txtEmail: {
                required: true,
                email: true,
            },
            txtPhone: {
                required: true,

            },
            txtMessage: {
                minlength: 2,
                required: true
            },

        },

        messages: {
            txtName: "",
            txtEmail: "",
            txtPhone: "",
            txtMessage: ""
        },


        submitHandler: function(form) {

            $.ajax({
                url: baseurl + 'front/contact',
                data: $('#frmContact').serialize(),
                type: "POST",
                success: function(data) {
                    // alert(data)
                    if (data == 'pass') {
                        $('#result_msg').html("<div class='alert alert-success'>Your message has been sent to the concern department</div>");

                        $('#txtName').val('');
                        $('#txtEmail').val('');
                        $('#txtPhone').val('');
                        $('#txtMessage').val('');

                    } else {


                    }

                }
            })
            return false;
        }

    });


    $('#contact-form').validate({

        errorPlacement: function(error, element) {
            error.insertAfter(element.parent());
        },

        rules: {
            txtName: {
                minlength: 2,
                required: true
            },
            txtEmail: {
                required: true,
                email: true,
            },
            txtSubject: {
                required: true,
            },
            txtMessage: {
                minlength: 2,
                required: true
            },

        },

        messages: {
            txtName: "Please enter the name",
            txtEmail: "Pleae enter email",
            txtSubject: "Pleae enter subject",
            txtMessage: "Pleae enter Message"
        },


        submitHandler: function(form) {

            $.ajax({
                url: baseurl + 'front/contact_form',
                data: $('#contact-form').serialize(),
                type: "POST",
                success: function(data) {

                    if (data == 'pass') {
                        $('#result_msg').html("<div class='alert alert-success'>Your message has been sent to the concern department</div>");
                    } else {

                        $('#result_msg').html("<div class='alert alert-danger'>Your message has been fail</div>");
                    }

                }
            })
            return false;
        }

    });


    // inquiry form

    $('#inquiry-form').validate({

        errorPlacement: function(error, element) {
            error.insertAfter(element.parent());
        },

        rules: {
            txtFName: {
                minlength: 2,
                required: true
            },
            txtLName: {
                minlength: 2,
                required: true
            },
            txtEmail: {
                required: true,
                email: true,
            },
            txtPhone: {
                required: true,
                minlength: 3,
            },
            ddlDeparture: {
                required: true
            },

            ddlDestination: {
                required: true
            },
            txtDeDate: {
                required: true
            },
            txtArDate: {
                required: true
            },

        },

        messages: {
            txtFName: "Please enter First the name",
            txtLName: "Please enter Last the name",
            txtEmail: "Please enter email",
            txtPhone: "Please enter phone number",
            ddlDeparture: "Please enter Departure",
            ddlDestination: "Please enter Destination",
            txtDeDate: "Please enter Depart Date ",
            txtArDate: "Please enter Arrival Date"
        },


        submitHandler: function(form) {

            $.ajax({
                url: baseurl + 'front/booking_form',
                data: $('#inquiry-form').serialize(),
                type: "POST",
                success: function(data) {

                    if (data == 'pass') {
                        $('#result_msg').html("<div class='alert alert-success'>Your inquiry has been sent to the concern department</div>");
                    } else {

                        $('#result_msg').html("<div class='alert alert-danger'>Your inquiry has been fail</div>");
                    }

                }
            })
            return false;
        }

    });

});