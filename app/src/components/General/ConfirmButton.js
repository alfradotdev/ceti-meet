import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import SpeedDial from '@material-ui/lab/SpeedDial';
import SpeedDialIcon from '@material-ui/lab/SpeedDialIcon';
import SpeedDialAction from '@material-ui/lab/SpeedDialAction';
import { CallEnd } from '@material-ui/icons';
import IconButton from '@material-ui/core/IconButton';
import ShareIcon from '@material-ui/icons/Share';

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

	/* { icon: <FileCopyIcon />, name: 'Copy' },
	{ icon: <ShareIcon />, name: 'Share' },
	{ icon: <FavoriteIcon />, name: 'Like' },*/

	{ id: 'leave', icon: <CallEnd style={{ 'color': 'red' }}>Leave Room </CallEnd>, name: 'Lave Meet' },
	{ id: 'share', icon: <ShareIcon />, name: 'Share Meet' }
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
					icon={action.icon}
					tooltipTitle={action.name}
					onClick={
						options.onClick[action.id]
					}
				/>
			))}
		</SpeedDial>
	);
}