import React, { useRef, useState } from 'react';
import { connect } from 'react-redux';
import { withStyles } from '@material-ui/core/styles';
import * as roomActions from '../../actions/roomActions';
import PropTypes from 'prop-types';
import { useIntl, FormattedMessage } from 'react-intl';
import Dialog from '@material-ui/core/Dialog';
import DialogTitle from '@material-ui/core/DialogTitle';
import DialogActions from '@material-ui/core/DialogActions';
import Button from '@material-ui/core/Button';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';

const styles = (theme) =>
	({
		root :
		{
		},
		dialogPaper :
		{
			width                          : '30vw',
			[theme.breakpoints.down('lg')] :
			{
				width : '40vw'
			},
			[theme.breakpoints.down('md')] :
			{
				width : '50vw'
			},
			[theme.breakpoints.down('sm')] :
			{
				width : '70vw'
			},
			[theme.breakpoints.down('xs')] :
			{
				width : '90vw'
			}
		},
		tabsHeader :
		{
			flexGrow : 1
		}
	});

const Confirm = ({
	confirmOpen,
	handleCloseConfirm,
	classes
}) =>
{
	return (
		<Dialog
			className={classes.root}
			open
			onClose={() => handleCloseConfirm(false)}
			classes={{
				paper : classes.dialogPaper
			}}
		>
			<DialogTitle id='form-dialog-title'>
				<FormattedMessage
					id='confirm.invite_people'
					defaultMessage='Invite People'
				/>
			</DialogTitle>
			<DialogContent>
				<FormattedMessage
					id='confirm.invite_people_message'
					defaultMessage='Share this information with the people you want to invite'
				/>
				<hr/>
				<div>{confirmOpen}</div>
			</DialogContent>
			<DialogActions>
				<Button
					onClick={() =>
					{
						handleCloseConfirm(false);
					}}
					color='primary'
				>
					<FormattedMessage
						id='label.ok'
						defaultMessage='Ok'
					/>
				</Button>
			</DialogActions>
		</Dialog>
	);
};

Confirm.propTypes =
{
	roomClient         : PropTypes.bool.isRequired,
	confirmOpen        : PropTypes.bool.isRequired,
	handleCloseConfirm : PropTypes.func.isRequired,
	classes            : PropTypes.object.isRequired
};

const mapStateToProps = (state) =>
	({
		roomClient  : state.roomClient,
		confirmOpen : state.room.confirmOpen
	});

const mapDispatchToProps = {
	handleCloseConfirm : roomActions.setConfirmOpen
};

export default connect(
	mapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.room.confirmOpen === next.room.confirmOpen
			);
		}
	}
)(withStyles(styles)(Confirm));
