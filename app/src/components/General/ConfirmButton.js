import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import SpeedDial from '@material-ui/lab/SpeedDial';
import SpeedDialIcon from '@material-ui/lab/SpeedDialIcon';
import SpeedDialAction from '@material-ui/lab/SpeedDialAction';
import { CallEnd } from '@material-ui/icons';
import LockIcon from '@material-ui/icons/Lock';
import LockOpenIcon from '@material-ui/icons/LockOpen';

const useStyles = makeStyles((theme) => ({
	root : {
		backgroundColor : 'red'
	},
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

const actions = [
	{
		id   : 'leave',
		icon : <CallEnd style={{ 'color': 'red' }}/>,
		name : 'Lave Meet'
	},
	{
		id         : 'locked',
		icon       : <LockIcon />,
		iconLocked : <LockOpenIcon />,
		name       : 'Lock room'
	}
];

export default function ConfirmButton(options)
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
			ariaLabel='Leave Room'
			className={classes.speedDial}
			hidden={hidden}
			icon={<SpeedDialIcon icon={<CallEnd/>} />}
			onClose={handleClose}
			onOpen={handleOpen}
			open={open}
			direction={'down'}
			root={classes.root}
		>
			{actions.map((action) => (
				<SpeedDialAction
					key={action.name}
					icon={action.id === 'locked' ? (options.lockedRoom ? action.icon : action.iconLocked) : action.icon}
					tooltipTitle={action.name}
					onClick={
						options.onClick[action.id]
					}
					//disabled={action.id === 'locked' && options.lockedRoom}
				/>
			))}
		</SpeedDial>
	);
}