import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import SpeedDial from '@material-ui/lab/SpeedDial';
import SpeedDialIcon from '@material-ui/lab/SpeedDialIcon';
import { CallEnd } from '@material-ui/icons';

const useStyles = makeStyles((theme) => ({
	speedDial : {
		position                                                   : 'absolute',
		'&.MuiSpeedDial-directionUp, &.MuiSpeedDial-directionLeft' : {
			bottom : theme.spacing(2),
			right  : theme.spacing(2)
		},
		'&.MuiSpeedDial-directionDown, &.MuiSpeedDial-directionRight' : {
			top  : theme.spacing(2),
			left : theme.spacing(2)
		},
		top   : '0px',
		color : 'red'
	}
}));

export default function ConfirmButton()
{
	const classes = useStyles();
	const [ open, setOpen ] = React.useState(false);
	const [ hidden ] = React.useState(false);

	const handleClose = () =>
	{
		setOpen(false);
	};

	const handleOpen = () =>
	{
		setOpen(true);
	};

	return (
		<SpeedDial
			style={{ top: '-15px', left: '-5px' }}
			ariaLabel='Manage Meet'
			className={classes.speedDial}
			hidden={hidden}
			icon={
				<SpeedDialIcon
					style={{
						padding         : '15px',
						width           : '100%',
						borderRadius    : '50px',
						height          : '100%',
						position        : 'absolute',
						backgroundColor : '#ff0000'
					}}
					icon={<CallEnd />}
				/>
			}
			onClose={handleClose}
			onOpen={handleOpen}
			open={open}
			direction={'down'}
			root={classes.root}
		/>
	);
}