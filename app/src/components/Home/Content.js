import React from 'react';
import { connect } from 'react-redux';
import { withStyles } from '@material-ui/core/styles';
import { withRoomContext } from '../../RoomContext';
import * as roomActions from '../../actions/roomActions';
import PropTypes from 'prop-types';
import CreateRoom from './CreateRoom';
import Grid from '@material-ui/core/Grid/Grid';
import { useIntl, FormattedMessage } from 'react-intl';
import DialogContentText from '@material-ui/core/DialogContentText';
import NuupImage from '../General/NuupImage';

const styles = (theme) => ({
	root : {
	},
	logo : {
		marginRight : 'auto'
	},
	link : {
		display      : 'block',
		textAlign    : 'center',
		marginBottom : theme.spacing(1)
	},
	divider : {
		marginBottom : theme.spacing(3)
	}
});

const Content = ({ classes }) =>
{
	return (
		<Grid container direction='row' spacing={4} justify='flex-start' alignItems='flex-start'>
			<Grid container item md={5}>
				<CreateRoom/>
			</Grid>
			<Grid container item md={7}>
				<DialogContentText gutterBottom>
					<h2>
						<FormattedMessage
							id='room.initialMessage'
							defaultMessage={
								'Teleconferencing platform without time limit or user limit'
							}
						/>
					</h2>
				</DialogContentText>
				<NuupImage/>
			</Grid>
		</Grid>
	);
};

Content.propTypes = {
	classes : PropTypes.object.isRequired
};

const mapStateToProps = (state) => ({
	aboutOpen : state.room.aboutOpen
});

const mapDispatchToProps = {
	handleCloseAbout : roomActions.setAboutOpen
};

export default withRoomContext(connect(
	mapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.room.aboutOpen === next.room.aboutOpen
			);
		}
	}
)(withStyles(styles)(Content)));
