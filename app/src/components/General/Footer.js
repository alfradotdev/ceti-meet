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
import * as appPropTypes from '../appPropTypes';
import { raisedHandsSelector, meProducersSelector } from '../Selectors';
import PanIcon from '@material-ui/icons/PanTool';
import ButtonControl from '../Containers/ButtonControl';

const styles = (theme) =>
	({
		footer : {
			position       : 'fixed',
			display        : 'flex',
			zIndex         : '21',
			bottom         : theme.spacing(1),
			flexDirection  : 'column',
			justifyContent : 'center',
			alignItems     : 'center'
		},
		panelLeft : {
			position : 'absolute',
			left     : theme.spacing(1)
		},
		panelRight : {
			position : 'absolute',
			right    : theme.spacing(1)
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
		baseclasses
	} = props;

	const chatTooltip = intl.formatMessage({
		id             : 'tooltip.messages',
		defaultMessage : 'Messages'
	});

	const defaultProps = {
		color    : 'secondary',
		children : <SmsIcon />
	};

	const raisedHandTip = intl.formatMessage({
		id             : 'tooltip.raisedHand',
		defaultMessage : 'Raised Hand'
	});

	return (
		<React.Fragment>
			<div
				className={classnames(
					classes.footer,
					classes.panelLeft,
					baseclasses.hiddenControls,
					baseclasses.toolAreaOpen
				)}
			>
				<Tooltip title={raisedHandTip}>
					<ButtonControl
						areaLabel={raisedHandTip}
						color={me.raisedHand ? 'primary' : null}
						onClick={() =>
						{
							roomClient.setRaisedHand(!me.raisedHand);
						}}
						type={'fab'}
						content={<PanIcon/>}
					/>
				</Tooltip>
			</div>
			<div
				className={classnames(
					classes.footer,
					classes.panelRight,
					baseclasses.hiddenControls,
					baseclasses.toolAreaOpen
				)}
			>
				<Tooltip title={chatTooltip}>
					<ButtonControl
						areaLabel={chatTooltip}
						onClick={() =>
						{
							toggleToolArea();
						}}
						type={'fab'}
						content={<Badge badgeContent={unread} max={20} {...defaultProps} />}
					/>
				</Tooltip>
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
		webcamProducer : appPropTypes.Producer,
		baseclasses 			: PropTypes.object.isRequired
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
			dispatch(toolareaActions.setToolTab('users'));

			setTimeout(() =>
			{
				dispatch(toolareaActions.setToolTab('chat'));
			}, 0);
		}
	});

export default withRoomContext(connect(
	makeMapStateToProps,
	mapDispatchToProps
)(withStyles(styles, { withTheme: true })(Footer)));