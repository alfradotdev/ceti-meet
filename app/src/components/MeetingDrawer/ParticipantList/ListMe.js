import React from 'react';
import { connect } from 'react-redux';
import { withStyles } from '@material-ui/core/styles';
import { withRoomContext } from '../../../RoomContext';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import * as appPropTypes from '../../appPropTypes';
import { useIntl } from 'react-intl';
import IconButton from '@material-ui/core/IconButton';
import Tooltip from '@material-ui/core/Tooltip';
import PanIcon from '@material-ui/icons/PanTool';
import Avatar from '@material-ui/core/Avatar';
import { blueGrey, green } from '@material-ui/core/colors';

const styles = (theme) =>
	({
		root :
		{
			width    : '100%',
			overflow : 'visible',
			cursor   : 'auto',
			display  : 'flex'
		},
		avatar :
		{
			borderRadius : '50%',
			height       : '2rem',
			marginTop    : theme.spacing(0.5)
		},
		peerInfo :
		{
			fontSize    : '1rem',
			display     : 'flex',
			paddingLeft : theme.spacing(1),
			flexGrow    : 1,
			alignItems  : 'center'
		},
		buttons :
		{
			padding : theme.spacing(1)
		},
		avatarColor : {
			color           : theme.palette.getContrastText(blueGrey[500]),
			backgroundColor : blueGrey[500]
		},
		blue :
		{
			color : window.style.primaryColor()
		},
		green : {
			color           : theme.palette.getContrastText(green[500]),
			backgroundColor : green[500]
		}
	});

const ListMe = (props) =>
{
	const intl = useIntl();

	const {
		roomClient,
		me,
		settings,
		classes
	} = props;

	const picture = me.picture;

	return (
		<div className={classes.root}>
			{me.picture ?
				<img alt='Peer avatar' className={classes.avatar} src={picture}/>
				:
				<Avatar className={classes.avatarColor}>{window.avatar.initials(settings.displayName)}</Avatar>
			}

			<div className={classes.peerInfo}>
				{settings.displayName}
			</div>
			<Tooltip
				title={intl.formatMessage({
					id             : 'tooltip.raisedHand',
					defaultMessage : 'Raise hand'
				})}
				placement='bottom'
			>
				<IconButton
					aria-label={intl.formatMessage({
						id             : 'tooltip.raisedHand',
						defaultMessage : 'Raise hand'
					})}
					className={
						classnames(me.raisedHand ? classes.blue : null, classes.buttons)
					}
					disabled={me.raisedHandInProgress}
					color='default'
					onClick={(e) =>
					{
						e.stopPropagation();

						roomClient.setRaisedHand(!me.raisedHand);
					}}
				>
					<PanIcon />
				</IconButton>
			</Tooltip>
		</div>
	);
};

ListMe.propTypes =
{
	roomClient : PropTypes.object.isRequired,
	me         : appPropTypes.Me.isRequired,
	settings   : PropTypes.object.isRequired,
	classes    : PropTypes.object.isRequired
};

const mapStateToProps = (state) => ({
	me       : state.me,
	settings : state.settings
});

export default withRoomContext(connect(
	mapStateToProps,
	null,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.me === next.me &&
				prev.settings === next.settings
			);
		}
	}
)(withStyles(styles)(ListMe)));
