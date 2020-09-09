import React, { useState } from 'react';
import { connect } from 'react-redux';
import { withStyles } from '@material-ui/core/styles';
import { withRoomContext } from '../../RoomContext';
import PropTypes from 'prop-types';
import { useIntl, FormattedMessage } from 'react-intl';
import DialogContentText from '@material-ui/core/DialogContentText';
import MuiDialogContent from '@material-ui/core/DialogContent';

import InputRoom from './Input';
import { Link } from 'react-router-dom';
import randomString from 'random-string';
import Grid from '@material-ui/core/Grid';
import NuupTitle from '../General/NuupTitle';
import * as settingsActions from '../../actions/settingsActions';
import Meetings from './Meetings';

const styles = (theme) =>
	({
		root : {
			position           : 'fixed',
			display            : 'flex',
			width              : '100%',
			height             : '100%',
			backgroundPosition : 'center',
			backgroundSize     : 'cover',
			backgroundRepeat   : 'no-repeat'
		},
		dialogTitle : {
		},
		dialogPaper : {
			width                          : '30vw',
			padding                        : theme.spacing(2),
			[theme.breakpoints.down('lg')] : {
				width : '40vw'
			},
			[theme.breakpoints.down('md')] : {
				width : '50vw'
			},
			[theme.breakpoints.down('sm')] : {
				width : '70vw'
			},
			[theme.breakpoints.down('xs')] : {
				width : '90vw'
			}
		},
		logo : {
			display       : 'block',
			paddingBottom : '1vh'
		},
		loginButton : {
			position : 'absolute',
			right    : theme.spacing(2),
			top      : theme.spacing(2),
			padding  : 0
		},
		largeIcon : {
			fontSize : '2em'
		},
		largeAvatar : {
			width  : 50,
			height : 50
		},
		green : {
			color : 'rgba(0, 153, 0, 1)'
		}
	});

const DialogContent = withStyles((theme) => ({
	root :
	{
		padding : theme.spacing(2)
	}
}))(MuiDialogContent);

const CreateRoom = ({ changeMeetDescription }) =>
{
	const intl = useIntl();

	const [ roomId, setRoomId ] =
		useState(randomString({ length: 8 }).toLowerCase());

	const name = '';

	const fnSetRoomId = (fnRoomId, fnName, fnDescription) =>
	{
		changeMeetDescription(fnDescription);
		setRoomId(fnRoomId, fnName);
	};

	const defaultMeetingName = intl.formatMessage({
		id             : 'room.defaultMeetingName',
		defaultMessage : 'Collaborative Meeting'
	});

	return (
		<div>
			<NuupTitle/>
			<DialogContent>
				<Grid container>
					<Grid container md={12} spacing={1} alignItems='flex-end'>
						<DialogContentText gutterBottom>
							<FormattedMessage
								id='room.chooseRoom'
								defaultMessage='Enter the meeting code'
							/>
						</DialogContentText>
						<InputRoom
							link={Link}
							roomId={roomId}
							onChange={(event) =>
							{
								event.stopPropagation();
								const { value } = event.target;

								fnSetRoomId(value.toLowerCase(), name, defaultMeetingName);
							}}
							onClick={(event) =>
							{
								event.stopPropagation();
								fnSetRoomId(roomId, name, defaultMeetingName);
							}}
							value={roomId}
							label={intl.formatMessage({
								id             : 'label.roomName',
								defaultMessage : 'Room name'
							})}
							button
							buttonText={
								<FormattedMessage
									id='label.chooseRoomButton'
									defaultMessage='Continue'
								/>
							}
						/>
						<DialogContentText gutterBottom style={{ paddingTop: '0px' }}>
							<small>
								<FormattedMessage
									id='room.changeCodeMessage'
									defaultMessage='Change this code based on your preference'
								/>
							</small>
						</DialogContentText>

						<Meetings
							onClick={(md, rid) =>
							{
								fnSetRoomId(rid, rid, md);
							}}
						/>
					</Grid>
				</Grid>
			</DialogContent>
		</div>
	);
};

CreateRoom.propTypes =
{
	roomClient            : PropTypes.any.isRequired,
	room                  : PropTypes.object.isRequired,
	loginEnabled          : PropTypes.bool.isRequired,
	loggedIn              : PropTypes.bool.isRequired,
	myPicture             : PropTypes.string,
	classes               : PropTypes.object.isRequired,
	changeMeetDescription : PropTypes.func.isRequired
};

const mapStateToProps = (state) =>
{
	return {
		room         : state.room,
		loginEnabled : state.me.loginEnabled,
		loggedIn     : state.me.loggedIn,
		myPicture    : state.me.picture
	};
};

const mapDispatchToProps = (dispatch) =>
	({
		changeMeetDescription : (meetDescription) =>
		{
			dispatch(settingsActions.setMeetDescription(meetDescription));
		}
	});

export default withRoomContext(connect(
	mapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.room.inLobby === next.room.inLobby &&
				prev.room.signInRequired === next.room.signInRequired &&
				prev.room.overRoomLimit === next.room.overRoomLimit &&
				prev.me.loginEnabled === next.me.loginEnabled &&
				prev.me.loggedIn === next.me.loggedIn &&
				prev.me.picture === next.me.picture
			);
		}
	}
)(withStyles(styles)(CreateRoom)));