import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import SpeedDial from '@material-ui/lab/SpeedDial';
import SpeedDialIcon from '@material-ui/lab/SpeedDialIcon';
import SpeedDialAction from '@material-ui/lab/SpeedDialAction';
import { CallEnd } from '@material-ui/icons';
import LockIcon from '@material-ui/icons/Lock';
import LockOpenIcon from '@material-ui/icons/LockOpen';
import { useIntl } from 'react-intl';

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

const actions = [
	{
		id   : 'leave',
		icon : <CallEnd style={{ 'color': 'red' }}/>
	},
	{
		id         : 'locked',
		icon       : <LockIcon />,
		iconLocked : <LockOpenIcon />
	}
];

export default function ConfirmButton(options)
{
	const intl = useIntl();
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

	const toolTips = {
		'leave' : intl.formatMessage({
			id             : 'tooltip.leaveMeet',
			defaultMessage : 'Leave Meet'
		}),
		'unLocked' : intl.formatMessage({
			id             : 'tooltip.lockRoom',
			defaultMessage : 'Lock Room'
		}),
		'locked' : intl.formatMessage({
			id             : 'tooltip.unLockRoom',
			defaultMessage : 'Unlock Room'
		})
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
		>
			{actions.map((action) => (
				<SpeedDialAction
					key={action.name}
					icon={action.id === 'locked' ? (options.lockedRoom ? action.icon : action.iconLocked) : action.icon}
					tooltipTitle={action.id === 'locked' ? toolTips[options.roomStatus] : toolTips[action.id]}
					onClick={
						options.onClick[action.id]
					}
				/>
			))}
		</SpeedDial>
	);
}