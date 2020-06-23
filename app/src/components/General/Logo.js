import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';

const useStyles = makeStyles((theme) => ({
	root : {
		position    				: 'fixed',
		width        			: '50px',
		height       			: '50px',
		margin          : 0,
		left         			: '30px',
		top             : '6px',
		padding         : '6px',
		backgroundImage : 'var(--molecule_logo_image)'
	},
	menuButton :
		{
			margin  : 0,
			padding : 0
		},
	logo :
	{
		display                      : 'none',
		marginLeft                   : 20,
		[theme.breakpoints.up('sm')] :
			{
				display : 'block'
			}
	}
}));

export default function CircularIndeterminate()
{
	const classes = useStyles();

	return (
		<div>
			<div className={classes.root}
				color='inherit'
			/>

			{ window.config.logo && <img alt='Logo' className={classes.logo} src={window.config.logo} /> }
			<Typography
				style={{ 'padding-left': '65px' }}
				className={classes.title}
				variant='h6'
				color='inherit'
				noWrap
			>
				{ window.config.title ? window.config.title : 'CETI Meet' }
			</Typography>
		</div>
	);
}