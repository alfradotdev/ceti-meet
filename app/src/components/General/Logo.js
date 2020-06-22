import React from 'react';
import { makeStyles } from '@material-ui/core/styles';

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
}));

export default function CircularIndeterminate()
{
	const classes = useStyles();

	return (
		<div className={classes.root}
			color='inherit'
		/>
	);
}