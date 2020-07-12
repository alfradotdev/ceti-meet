import React from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { withRoomContext } from '../../RoomContext';
import { withStyles } from '@material-ui/core/styles';
import * as toolareaActions from '../../actions/toolareaActions';
import { useIntl } from 'react-intl';
import classnames from 'classnames';
import Badge from '@material-ui/core/Badge';
import Tooltip from '@material-ui/core/Tooltip';
import SmsIcon from '@material-ui/icons/Sms';
import Fab from '@material-ui/core/Fab';
import * as appPropTypes from '../appPropTypes';
import { raisedHandsSelector, meProducersSelector } from '../Selectors';
import FlipCameraIosIcon from '@material-ui/icons/FlipCameraIos';

const styles = (theme) =>
	({
		footer : {
			borderTop : 'none',
			position  : 'fixed',
			bottom    : '33px',
			height    : 'auto',

			/* width     : '100%',*/
			padding : '5px',
			margin  : '0',
			zIndex  : '30'
		},
		icon       : theme.icon,
		cameraIcon : {
			float : 'left'
		},
		chatIcon : {
			float : 'right'

		},
		panelLeft : {
			float    : 'left',
			position : 'fixed',
			left     : '6px',
			bottom   : '38px'
		},
		panelRight : {
			float    : 'right',
			position : 'fixed',
			right    : '6px',
			bottom   : '38px'
		},
		shape : {
			backgroundColor : theme.palette.primary.main,
			width           : 40,
			height          : 40
		},
		shapeCircle : {
			borderRadius : '50%'
		}
	});

const Footer = (props) =>
{
	const intl = useIntl();

	const {
		toggleToolArea,
		classes,
		unread,
		roomClient,
		me,
		settings,
		webcamProducer
	} = props;

	const chatTooltip = intl.formatMessage({
		id             : 'tooltip.messages',
		defaultMessage : 'Messages'
	});

	let webcams;

	if (me.webcamDevices)
		webcams = Object.values(me.webcamDevices);
	else
		webcams = [];

	const defaultProps = {
		color    : 'secondary',
		children : <SmsIcon />
	};

	let webcamState;

	if (webcamProducer)
	{
		webcamState = 'on';
	}
	else
	{
		webcamState = 'off';
	}

	return (
		<React.Fragment>
			<div
				position='fixed'
				className={classnames(classes.footer)}
			>
				<div
					className={classnames(classes.panelLeft)}
				>
					{webcams.length > 1 &&
						<Tooltip title={chatTooltip}>
							<Fab
								aria-label={intl.formatMessage({
									id             : 'room.switchCamera',
									defaultMessage : 'Switch Camera'
								})}
								className={classnames(classes.icon, classes.cameraIcon)}
								color='default'
								size='large'
								disabled={webcamState !== 'on'}
								onClick={() =>
								{
									let currentCam = 0;

									if (webcams[currentCam].deviceId === settings.selectedWebcam)
									{
										currentCam = (currentCam + 1) > webcams.length ? 0 : currentCam + 1;
									}

									roomClient.updateWebcam({
										restart     : true,
										newDeviceId : webcams[currentCam].deviceId
									});
								}}
							>
								<FlipCameraIosIcon/>
							</Fab>
						</Tooltip>
					}
				</div>
				<div
					className={classnames(classes.panelRight)}
				>
					<Tooltip title={chatTooltip}>
						<Fab
							aria-label={intl.formatMessage({
								id             : 'tooltip.messages',
								defaultMessage : 'Messages'
							})}
							className={classnames(classes.icon, classes.chatIcon)}
							color='primary'
							size='large'
							onClick={() => toggleToolArea()}
						>
							<Badge badgeContent={unread} max={20} {...defaultProps} />
						</Fab>
					</Tooltip>
				</div>
			</div>
		</React.Fragment>
	);
};

Footer.propTypes =
	{
		settings       : PropTypes.object.isRequired,
		roomClient     : PropTypes.any.isRequired,
		toggleToolArea : PropTypes.func.isRequired,
		classes        : PropTypes.object.isRequired,
		theme          : PropTypes.object.isRequired,
		me             : appPropTypes.Me.isRequired,
		unread         : PropTypes.number.isRequired,
		webcamProducer : appPropTypes.Producer
	};

const makeMapStateToProps = () =>
{
	const mapStateToProps = (state) =>
		({
			settings     : state.settings,
			toolAreaOpen : state.toolarea.toolAreaOpen,
			unread       : state.toolarea.unreadMessages +
				state.toolarea.unreadFiles + raisedHandsSelector(state),
			...meProducersSelector(state),
			me : state.me
		});

	return mapStateToProps;
};

const mapDispatchToProps = (dispatch) =>
	({
		toggleToolArea : () =>
		{
			dispatch(toolareaActions.toggleToolArea());
			dispatch(toolareaActions.setToolTab('chat'));
		}
	});

export default withRoomContext(connect(
	makeMapStateToProps,
	mapDispatchToProps
)(withStyles(styles, { withTheme: true })(Footer)));