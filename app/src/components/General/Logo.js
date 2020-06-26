import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';

const useStyles = makeStyles((theme) => ({
	root : {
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
		marginLeft                   : 20,
		[theme.breakpoints.up('sm')] :
		{
			display : 'block'
		}
	},
	title : {
		paddingLeft                    : '65px',
		[theme.breakpoints.down('xs')] :
			{
				display    	: 'none',
				paddingLeft : '50px'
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