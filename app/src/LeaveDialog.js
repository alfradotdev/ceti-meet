import React from 'react';
import { Link } from 'react-router-dom';
import { withStyles } from '@material-ui/core/styles';
import Dialog from '@material-ui/core/Dialog';
import DialogContentText from '@material-ui/core/DialogContentText';
import Button from '@material-ui/core/Button';
import MuiDialogTitle from '@material-ui/core/DialogTitle';
import MuiDialogContent from '@material-ui/core/DialogContent';
import MuiDialogActions from '@material-ui/core/DialogActions';

const styles = (theme) =>
    ({
        root: {
            display: 'flex',
            width: '100%',
            height: '100%',
            backgroundColor: 'var(--background-color)',
            backgroundImage: `url(${window.config ? window.config.background : null})`,
            backgroundAttachment: 'fixed',
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat'
        },
        dialogTitle: {},
        dialogPaper: {
            width: '30vw',
            padding: theme.spacing(2),
            [theme.breakpoints.down('lg')]: {
                width: '40vw'
            },
            [theme.breakpoints.down('md')]: {
                width: '50vw'
            },
            [theme.breakpoints.down('sm')]: {
                width: '70vw'
            },
            [theme.breakpoints.down('xs')]: {
                width: '90vw'
            }
        },


    });

const DialogTitle = withStyles(styles)((props) => {
            const { children, classes, ...other } = props;

            return ( < MuiDialogTitle disableTypography className = { classes.dialogTitle } {...other } > {
                    window.config.logo && < img alt = 'Logo'
                    className = { classes.logo }
                    src = { window.config.logo }
                    /> } <Typography variant = 'h5' > { children } </Typography >

                    <
                    /MuiDialogTitle>
                );
            });

        const DialogContent = withStyles((theme) => ({
            root: {
                padding: theme.spacing(2)
            }
        }))(MuiDialogContent);

        const DialogActions = withStyles((theme) => ({
            root: {
                margin: 0,
                padding: theme.spacing(1)
            }
        }))(MuiDialogActions);