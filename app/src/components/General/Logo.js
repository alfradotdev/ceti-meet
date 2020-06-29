import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';
import { Grid } from '@material-ui/core';

const useStyles = makeStyles((theme) => ({
	root : {
		width                       			: '51px',
		height                      			: '51px',
		margin                         : 0,
		left                        			: '30px',
		top                            : '6px',
		padding                        : '6px',
		backgroundImage                : 'var(--molecule_logo_image)',
		backgroundRepeat            			: 'no-repeat',
		[theme.breakpoints.down('xs')] :
			{
				height	: '43px',
				left			: '15px'
			}
	},
	menuButton :
		{
			margin  : 0,
			padding : 0
		},
	logo :
		{
			display                      : 'none',
			height                 						: '43px',
			marginLeft                   : 20,
			[theme.breakpoints.up('sm')] :
				{
					display : 'block'
				}
		},
	title :
		{
			position                     : 'relative',
			display                      : 'none',
			top                       			: '8px',
			marginLeft                   : 20,
			[theme.breakpoints.up('sm')] :
				{
					display : 'block'
				}
		},
	small : {
		display                       	: 'none',
		position                   				: 'fixed',
		width                       			: '51px',
		height                      			: '51px',
		margin                         : 0,
		left                        			: '30px',
		top                            : '6px',
		padding                        : '6px',
		backgroundImage                : 'var(--molecule_logo_image)',
		backgroundRepeat            			: 'no-repeat',
		[theme.breakpoints.down('xs')] :
			{
				height 	: '43px',
				left 			: '15px',
				display	: 'block'
			}
	}
}));

export default function CircularIndeterminate()
{
	const classes = useStyles();

	return (
		<Grid container>
			<div className={classes.small} color='inherit'/>
			{ window.config.logo ? <img alt='Logo' className={classes.logo} src={window.config.logo} /> : <div className={classes.root} color='inherit'/>}
			<Typography
				className={classes.title}
				variant='h6'
				color='inherit'
				noWrap
			>
				{window.config.title ? window.config.title : 'CETI Meet'}
			</Typography>
		</Grid>
	);
}